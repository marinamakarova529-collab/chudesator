(function (global) {
  "use strict";

  const SPARK_TARGETS =
    '.feature[data-screen="message"],' +
    '.feature[data-screen="ritual"],' +
    '.feature[data-screen="kick"],' +
    '.feature[data-screen="ask"],' +
    '.community-card[data-screen="community"]';

  const SPARK_COLORS = ["#8f6ad8", "#ffd978", "#2ec4b0"];

  const CONFIG = {
    sparkSize: 10,
    sparkRadius: 15,
    sparkCount: 8,
    duration: 400,
    extraScale: 1
  };

  let canvas = null;
  let ctx = null;
  let sparks = [];
  let animationId = null;
  let enabled = true;
  let motionQuery = null;

  function easeOut(t) {
    return t * (2 - t);
  }

  function randomColor() {
    return SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
  }

  function resizeCanvas() {
    if (!canvas) return;
    const width = global.innerWidth;
    const height = global.innerHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  function addSparks(x, y) {
    const now = performance.now();
    for (let i = 0; i < CONFIG.sparkCount; i += 1) {
      sparks.push({
        x,
        y,
        angle: (2 * Math.PI * i) / CONFIG.sparkCount,
        startTime: now,
        color: randomColor()
      });
    }
  }

  function draw(timestamp) {
    if (!ctx || !canvas) {
      animationId = global.requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (enabled) {
      sparks = sparks.filter(spark => {
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= CONFIG.duration) return false;

        const progress = elapsed / CONFIG.duration;
        const eased = easeOut(progress);
        const distance = eased * CONFIG.sparkRadius * CONFIG.extraScale;
        const lineLength = CONFIG.sparkSize * (1 - eased);

        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

        ctx.strokeStyle = spark.color;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        return true;
      });
    } else {
      sparks = [];
    }

    animationId = global.requestAnimationFrame(draw);
  }

  function handlePointerDown(event) {
    if (!enabled || event.button > 0) return;

    const target = event.target.closest(SPARK_TARGETS);
    if (!target) return;

    addSparks(event.clientX, event.clientY);
  }

  function setEnabled(value) {
    enabled = value;
    if (!enabled) sparks = [];
    if (canvas) {
      canvas.hidden = !enabled;
    }
  }

  function init() {
    motionQuery = global.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(!motionQuery.matches);

    canvas = document.createElement("canvas");
    canvas.className = "click-spark-layer";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    ctx = canvas.getContext("2d");
    resizeCanvas();

    global.addEventListener("resize", resizeCanvas);
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });

    motionQuery.addEventListener("change", () => {
      setEnabled(!motionQuery.matches);
    });

    animationId = global.requestAnimationFrame(draw);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
