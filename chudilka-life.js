(function (global) {
  "use strict";

  const REACT_BUTTONS =
    '.feature[data-screen="message"],' +
    '.feature[data-screen="ritual"],' +
    '.feature[data-screen="kick"],' +
    '.feature[data-screen="ask"],' +
    '.community-card[data-screen="community"]';

  const MASCOT_SELECTOR = ".hero img, .emotion-stage .mascot-mini";
  const STAR_SYMBOLS = ["✦", "★", "✧"];
  const STAR_COLORS = ["#8f6ad8", "#ffd978", "#2ec4b0"];
  const POCKET_ITEMS = [
    { symbol: "✦", color: "#8f6ad8" },
    { symbol: "♥", color: "#2ec4b0" },
    { symbol: "📜", color: "#ffd978" }
  ];

  let enabled = true;
  let motionQuery = null;
  let pocketTimer = null;
  let pocketBusy = false;
  let activeWrap = null;
  let observer = null;

  function prefersReducedMotion() {
    return motionQuery && motionQuery.matches;
  }

  function wrapMascot(img) {
    if (img.closest(".chudilka-wrap")) {
      return img.closest(".chudilka-wrap");
    }

    const wrap = document.createElement("div");
    wrap.className = "chudilka-wrap";
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);

    const pocket = document.createElement("div");
    pocket.className = "chudilka-pocket";
    pocket.setAttribute("aria-hidden", "true");
    wrap.appendChild(pocket);

    if (img.closest(".hero")) {
      wrap.classList.add("chudilka-wrap--hero");
    }

    return wrap;
  }

  function getVisibleWrap() {
    const wraps = document.querySelectorAll(".chudilka-wrap");
    for (let i = 0; i < wraps.length; i += 1) {
      const wrap = wraps[i];
      const rect = wrap.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return wrap;
    }
    return null;
  }

  function spawnStars(wrap) {
    const count = 2 + Math.floor(Math.random() * 2);

    for (let i = 0; i < count; i += 1) {
      const star = document.createElement("span");
      star.className = "chudilka-star-pop";
      star.textContent = STAR_SYMBOLS[i % STAR_SYMBOLS.length];
      star.style.color = STAR_COLORS[i % STAR_COLORS.length];
      star.style.left = `${32 + Math.random() * 36}%`;
      star.style.top = `${10 + Math.random() * 28}%`;
      star.style.animationDelay = `${i * 0.06}s`;
      wrap.appendChild(star);
      star.addEventListener("animationend", () => star.remove(), { once: true });
    }
  }

  function reactChudilka() {
    if (!enabled) return;

    const wrap = getVisibleWrap();
    if (!wrap || wrap.classList.contains("chudilka-react")) return;

    wrap.classList.add("chudilka-react");
    spawnStars(wrap);
    wrap.addEventListener("animationend", () => {
      wrap.classList.remove("chudilka-react");
    }, { once: true });
  }

  function stopPocketLoop() {
    clearTimeout(pocketTimer);
    pocketTimer = null;
    pocketBusy = false;
  }

  function schedulePocket(wrap) {
    if (!enabled || !wrap) return;
    clearTimeout(pocketTimer);
    const delay = 8000 + Math.random() * 6000;
    pocketTimer = global.setTimeout(() => spawnPocketItem(wrap), delay);
  }

  function spawnPocketItem(wrap) {
    if (!enabled || !wrap || !wrap.isConnected) return;

    if (pocketBusy) {
      schedulePocket(wrap);
      return;
    }

    const pocket = wrap.querySelector(".chudilka-pocket");
    if (!pocket) {
      schedulePocket(wrap);
      return;
    }

    pocketBusy = true;
    const item = POCKET_ITEMS[Math.floor(Math.random() * POCKET_ITEMS.length)];
    const el = document.createElement("span");
    el.className = "pocket-item";
    el.textContent = item.symbol;
    el.style.color = item.color;
    pocket.appendChild(el);

    el.addEventListener("animationend", () => {
      el.remove();
      pocketBusy = false;
      if (enabled && wrap.isConnected && wrap === activeWrap) {
        schedulePocket(wrap);
      }
    }, { once: true });
  }

  function setupMascots() {
    let foundNew = false;
    document.querySelectorAll(MASCOT_SELECTOR).forEach(img => {
      if (!img.closest(".chudilka-wrap")) {
        wrapMascot(img);
        foundNew = true;
      }
    });

    const wrap = getVisibleWrap();
    if (wrap !== activeWrap) {
      activeWrap = wrap;
      stopPocketLoop();
      if (enabled && activeWrap) {
        schedulePocket(activeWrap);
      }
    } else if (foundNew && enabled && activeWrap && !pocketTimer) {
      schedulePocket(activeWrap);
    }
  }

  function handlePointerDown(event) {
    if (!enabled || event.button > 0) return;

    if (event.target.closest(MASCOT_SELECTOR)) {
      reactChudilka();
      return;
    }

    if (event.target.closest(REACT_BUTTONS)) {
      reactChudilka();
    }
  }

  function setEnabled(value) {
    enabled = value;
    if (!enabled) {
      stopPocketLoop();
      document.querySelectorAll(".chudilka-react").forEach(wrap => {
        wrap.classList.remove("chudilka-react");
      });
      document.querySelectorAll(".chudilka-star-pop, .pocket-item").forEach(el => el.remove());
      return;
    }
    setupMascots();
  }

  function init() {
    motionQuery = global.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(!motionQuery.matches);

    const app = document.getElementById("app");
    if (app) {
      observer = new MutationObserver(() => {
        global.requestAnimationFrame(setupMascots);
      });
      observer.observe(app, { childList: true, subtree: true });
    }

    setupMascots();
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });

    motionQuery.addEventListener("change", () => {
      setEnabled(!motionQuery.matches);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
