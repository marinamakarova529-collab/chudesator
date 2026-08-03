const messages = [{"title": "Знак уже пришёл", "text": "Не жди особого знака. Вот он — ты читаешь это послание. Теперь сделай хотя бы один маленький шаг."}, {"title": "Всё идёт по плану", "text": "Даже если сейчас всё похоже на бардак, не волнуйся. Возможно, это просто очень творческий план."}, {"title": "Разрешение получено", "text": "Сегодня официально разрешается быть собой. Документ подписан Чудилкой и заверен блёстками."}, {"title": "День маленьких побед", "text": "Не обязательно сегодня покорять мир. Для начала можно покорить немытую кружку и одно отложенное дело."}, {"title": "Не торопи чудо", "text": "Некоторые чудеса опаздывают, потому что долго выбирают красивый наряд. Продолжай заниматься своими делами."}, {"title": "Хорошие новости идут", "text": "Хорошие новости уже направляются к тебе. Надеемся, они не свернули по дороге в булочную."}, {"title": "Выбирай себя", "text": "Сегодня хотя бы один раз стоит спросить себя: «А чего хочется именно мне?» И постараться не отвечать: «Чтобы все отстали»."}, {"title": "Сомнения отменяются", "text": "Сомневаться можно. Но недолго — у тебя сегодня запланированы дела поинтереснее."}, {"title": "Время начинать", "text": "Идеальный момент снова не пришёл. Поэтому придётся начинать в обычный."}, {"title": "День приятной неожиданности", "text": "Сегодня может произойти что-то хорошее. Держи глаза открытыми, а карманы — желательно тоже."}, {"title": "Ты справляешься", "text": "Позади уже многое из того, что когда-то пугало. Так что и сегодняшний день тоже можно пройти."}, {"title": "Не усложняй", "text": "Возможно, решение проще, чем кажется. Чудилка советует убрать драматическую музыку и посмотреть ещё раз."}, {"title": "День доброты к себе", "text": "Сегодня запрещено разговаривать с собой строже, чем с любимым человеком. Нарушители получают обнимательный штраф."}, {"title": "Пора отпустить", "text": "Не всё нужно нести с собой дальше. Некоторые мысли уже давно просятся на выход."}, {"title": "Маленькое чудо", "text": "Заметь сегодня хотя бы одну хорошую мелочь. Чудеса часто маскируются под обычные дни."}, {"title": "Можно передумать", "text": "Ты имеешь право изменить решение, маршрут и даже любимую кружку. Это не слабость. Это обновление настроек."}, {"title": "День лёгкости", "text": "Попробуй сегодня не бороться со всем подряд. Иногда дверь открывается в другую сторону."}, {"title": "Всё не зря", "text": "Даже странные повороты иногда приводят туда, куда по прямой не добраться."}, {"title": "Чудилка верит", "text": "Чудилка верит в хороший исход. Но просит не перекладывать на неё всю работу."}, {"title": "Главное послание", "text": "Необязательно видеть весь путь. Достаточно заметить следующий шаг."}];
const rituals = [{"title": "Монета-начальница", "category": "Деньги и работа", "steps": "Возьми монету, положи её в кошелёк отдельно от остальных и скажи: «Назначаю тебя ответственной за пополнение отдела». Оставь её там до конца недели.", "phrase": "Финансовый отдел укомплектован."}, {"title": "Денежная перекличка", "category": "Деньги и работа", "steps": "Открой кошелёк и торжественно произнеси: «Кто здесь уже есть — оставайтесь. Кто ещё в пути — не задерживайтесь». После этого наведи в кошельке порядок.", "phrase": "Порядок любит пополнение."}, {"title": "Чашка возможностей", "category": "Деньги и работа", "steps": "Налей чай или кофе в любимую кружку и назови её «Чашей новых возможностей». Пока пьёшь, запиши одну идею, которая может принести пользу или доход.", "phrase": "Возможность найдена. Осталось её не расплескать."}, {"title": "Главный звонок", "category": "Деньги и работа", "steps": "Перед важным звонком приложи телефон к ладони и скажи: «Телефон, не подведи. Голос, не дрожи. Клиент, будь добр». После этого позвони без долгих раздумий.", "phrase": "Связь с удачей установлена."}, {"title": "Танец одной минуты", "category": "Настроение", "steps": "Включи любую бодрую песню и танцуй ровно одну минуту. Движения должны быть настолько странными, чтобы плохое настроение растерялось и ушло.", "phrase": "Настроение не выдержало конкуренции."}, {"title": "Корона хорошего дня", "category": "Настроение", "steps": "Надень на голову любой безопасный предмет, похожий на корону: ободок, полотенце или бумажный венец. Скажи: «Объявляю этот день пригодным для хороших событий».", "phrase": "Корона надета. День предупреждён."}, {"title": "Карман радости", "category": "Настроение", "steps": "Положи в карман маленькую приятную вещь: конфету, камешек, пуговицу или записку. Каждый раз, касаясь её, вспоминай что-то хорошее.", "phrase": "Запас радости активирован."}, {"title": "Смешная походка", "category": "Настроение", "steps": "Пройди по комнате походкой очень важного волшебного министра. В конце объяви: «Настроение рассмотрено. Решение принято: улучшить».", "phrase": "Постановление вступило в силу."}, {"title": "Билет в желаемое", "category": "Желания", "steps": "Напиши желание на маленьком листочке, сложи его как билет и положи в книгу или ежедневник. Подпиши: «Маршрут согласован. Движение начато». Затем сделай один реальный шаг к желанию.", "phrase": "Посадка на маршрут началась."}, {"title": "Стул будущего", "category": "Желания", "steps": "Поставь рядом пустой стул и представь, что на нём сидит твоя версия, которая уже решила нужную задачу. Спроси её: «Что мне сделать первым?» Запиши первый разумный ответ.", "phrase": "Совет из будущего принят."}, {"title": "Письмо из завтра", "category": "Желания", "steps": "Напиши три предложения от себя из завтрашнего дня: «Спасибо, что сегодня ты…» Допиши конкретное действие и выполни его.", "phrase": "Будущее уже довольно."}, {"title": "Кнопка запуска", "category": "Желания", "steps": "Выбери любую кнопку дома: на чайнике, ноутбуке или выключателе. Перед нажатием скажи: «Запускаю движение к желаемому». После этого удели своей цели хотя бы пять минут.", "phrase": "Система запущена."}, {"title": "Выселение беспорядка", "category": "Дом и уют", "steps": "Выбери один маленький участок: полку, стол или ящик. Скажи: «Уважаемый беспорядок, срок аренды закончился». Убирай только пять минут.", "phrase": "Освобождение площади завершено."}, {"title": "Дом благодарит", "category": "Дом и уют", "steps": "Пройди по дому и поправь три вещи: подушку, занавеску, кружку или плед. Скажи: «Дом, я о тебе забочусь. А ты заботься обо мне».", "phrase": "Дом услышал и уютно кивнул."}, {"title": "Волшебная тряпочка", "category": "Дом и уют", "steps": "Назначь обычную салфетку волшебной и убери ею одну поверхность. После завершения объяви: «Участок очищен. Свет и порядок допущены».", "phrase": "Чистота официально замечена."}, {"title": "Аромат нового дня", "category": "Дом и уют", "steps": "Открой окно на несколько минут или используй приятный безопасный аромат. Представь, что вместе со свежим воздухом в дом входит новое настроение.", "phrase": "Воздух обновлён, настроение тоже."}, {"title": "Пакет переживаний", "category": "Когда всё надоело", "steps": "Возьми бумажный пакет или конверт, напиши на нём: «Временно не обслуживается». Положи внутрь записку с тем, что тебя раздражает, и убери её до завтра.", "phrase": "Переживания отправлены на временное хранение."}, {"title": "Перерыв имени меня", "category": "Когда всё надоело", "steps": "Поставь таймер на десять минут. В это время запрещено решать проблемы, спасать мир и мысленно спорить с людьми. Можно пить чай и смотреть в окно.", "phrase": "Мир подождал и не развалился."}, {"title": "Громкое фырканье", "category": "Когда всё надоело", "steps": "Встань перед зеркалом, глубоко вдохни и несколько раз выразительно фыркни. Затем скажи: «Всё лишнее выфыркано. Остальное решим постепенно».", "phrase": "Лишнее выфыркано."}, {"title": "Носки решительности", "category": "Когда всё надоело", "steps": "Надень самые яркие или разные носки. Объяви: «Сегодня решения принимают носки. А они настроены смело». После этого сделай одно дело, которое давно ждёт своего часа.", "phrase": "Носки проголосовали за действие."}];
const kicks = [{"state": "Не могу начать", "text": "Не начинай всё дело. Открой файл, достань нужную вещь или сделай первый звонок. Первый шаг тоже считается работой."}, {"state": "Всё откладываю", "text": "Ты можешь отложить это ещё раз. Но тогда оно снова придёт завтра и сядет рядом. Лучше потрать на него пять минут сегодня."}, {"state": "Боюсь", "text": "Ошибка — это не финал. Это черновик, который слишком рано вышел погулять."}, {"state": "Нет сил", "text": "Сегодня не нужен подвиг. Выбери самое маленькое полезное действие и после него отдохни без чувства вины."}, {"state": "Хочу идеально", "text": "Идеально — подозрительный гражданин. Он много обещает, но почти никогда не приходит. Делай достаточно хорошо."}, {"state": "Не верю в себя", "text": "Вера может подойти позже. Пока начни без неё — пусть догоняет."}, {"state": "Слишком много дел", "text": "Не смотри на всю гору. Подними один камешек. Потом ещё один."}, {"state": "Не знаю, с чего начать", "text": "Начни с того, что займёт меньше десяти минут. Мозгу нужен не план захвата мира, а доказательство движения."}, {"state": "Сомневаюсь", "text": "Сомнения услышаны и внесены в протокол. Решение Чудилки: всё равно попробовать."}, {"state": "Боюсь звонить", "text": "Человек на другом конце телефона не видит, как ты волнуешься. Выпрями спину, улыбнись и нажми кнопку."}, {"state": "Не хочется", "text": "Не хотеться — разрешается. Не делать ничего вечно — уже неудобно. Сделай только начало."}, {"state": "Нет сил думать", "text": "Перестань решать всё в голове. Запиши три варианта на бумаге. Бумага умеет держать мысли вместо тебя."}, {"state": "Кажется, поздно", "text": "Поздно было вчера. Сегодня уже новый день и новая попытка."}, {"state": "Сравниваю себя", "text": "Ты видишь чужую витрину и сравниваешь её со своей кладовкой. Вернись к своему пути."}, {"state": "Ничего не получается", "text": "Возможно, сейчас получается не результат, а опыт. Он тоже пригодится, хотя ведёт себя заносчиво."}, {"state": "Хочу всё бросить", "text": "Сначала отдохни. Важные решения не стоит принимать на разряженной батарейке."}, {"state": "Нужен пинок посильнее", "text": "Вставай. Бери нужную вещь. Ставь таймер на пять минут. Переговоры закончены."}, {"state": "Нужен пинок понежнее", "text": "Давай без насилия над собой. Один маленький шаг, чашка чая и немного добрых слов себе."}, {"state": "Боюсь, что не оценят", "text": "Сначала создай. Оценивать будут потом. Пустую страницу пока ещё никто не похвалил."}, {"state": "Нет мотивации", "text": "Мотивация не всегда приходит перед делом. Иногда она появляется после первых пяти минут."}];
const answers = ["Да. Но начинать придётся тебе.", "Нет. И, кажется, ответ уже известен.", "Скорее да, чем «ой, зачем мне это было нужно».", "Пока не время. Дай ситуации немного подышать.", "Попробуй. Но сначала придумай запасной план.", "Чудилка голосует за «да».", "Ответ спрятался. Спроси ещё раз после чая.", "Нет. Береги силы для чего-нибудь более стоящего.", "Да, но маленькими шагами и без героического надрыва.", "Похоже, решение уже принято. Осталось найти красивое подтверждение.", "Стоит начать. Продолжать или нет — решишь после первой попытки.", "Сегодня лучше наблюдать, а не торопить события.", "Можно. Только не обещай себе невозможного.", "Хорошая идея. Подозрительно хорошая.", "Не сегодня. Сегодня займись тем, что давно лежит под носом.", "Сначала собери больше информации. Хрустальный шар опять запотел.", "Да. Особенно если от этой мысли тебе становится легче.", "Нет. Отказ иногда тоже открывает нужную дверь.", "Сделай первый шаг и посмотри, как откликнется жизнь.", "Чудилка не знает. Зато напоминает: важные решения всё равно принимаешь ты."];

const app = document.getElementById("app");
const toastEl = document.getElementById("toast");
const confettiLayer = document.getElementById("confetti");

const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      if (!value) return fallback;
      return JSON.parse(value);
    } catch {
      try {
        localStorage.removeItem(key);
      } catch {}
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast("Не удалось сохранить данные. Проверь память браузера или освободи место.");
      return false;
    }
  }
};

let favorites = storage.get("chudesatorFavorites", []);
let diary = storage.get("chudesatorDiary", []);
let userMiracles = storage.get("chudesatorUserMiracles", []);
let currentScreen = "home";
let currentRitualCategory = "Все";
let currentCatalogTab = "Послания";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, s => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  })[s]);
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function dateHash() {
  const d = new Date();
  const str = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
  return [...str].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
}

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function celebrate() {
  const symbols = ["✨","⭐","💜","🎉","🌟","🪄","💫","🎊","🟣","🟡","🔹"];
  const burstOrigins = [
    {x: 18, y: 76},
    {x: 50, y: 60},
    {x: 82, y: 76}
  ];

  document.body.classList.add("celebration-flash");
  setTimeout(() => document.body.classList.remove("celebration-flash"), 700);

  // Крупное конфетти сверху
  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = randomItem(symbols);
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.fontSize = `${18 + Math.random() * 22}px`;
    piece.style.animationDelay = `${Math.random() * .65}s`;
    piece.style.animationDuration = `${1.8 + Math.random() * 1.7}s`;
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 4300);
  }

  // Световые брызги и мини-салюты из трёх точек
  burstOrigins.forEach((origin, burstIndex) => {
    for (let i = 0; i < 24; i++) {
      const spark = document.createElement("span");
      spark.className = "spark-piece";
      spark.textContent = randomItem(["✦","✧","•","★","✺"]);
      spark.style.left = `${origin.x}%`;
      spark.style.top = `${origin.y}%`;
      spark.style.fontSize = `${14 + Math.random() * 22}px`;
      spark.style.animationDelay = `${burstIndex * .12 + Math.random() * .18}s`;
      spark.style.setProperty("--angle", `${Math.random() * 360}deg`);
      spark.style.setProperty("--distance", `${85 + Math.random() * 190}px`);
      confettiLayer.appendChild(spark);
      setTimeout(() => spark.remove(), 2600);
    }
  });

  // Кольца салюта
  burstOrigins.forEach((origin, index) => {
    const ring = document.createElement("span");
    ring.className = "firework-ring";
    ring.style.left = `${origin.x}%`;
    ring.style.top = `${origin.y}%`;
    ring.style.animationDelay = `${index * .14}s`;
    confettiLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 1800);
  });
}

function setActiveNav(screen) {
  document.querySelectorAll(".nav-item").forEach(btn => {
    const isActive = btn.dataset.screen === screen;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });
}

function screenHead(title) {
  return `<div class="screen-head">
    <button data-screen="home" aria-label="Назад">←</button>
    <h2>${escapeHtml(title)}</h2>
  </div>`;
}

function itemKey(item) {
  return `${item.type}|${item.title}|${item.text || item.steps || ""}`;
}

function saveFavorite(item) {
  const key = itemKey(item);
  if (favorites.some(x => itemKey(x) === key)) {
    showToast("Это уже живёт в избранном 💜");
    return;
  }
  favorites.unshift(item);
  storage.set("chudesatorFavorites", favorites);
  showToast("Чудилка спрятала это в кармашек");
}

async function shareText(title, text) {
  const payload = `${title}\n\n${text}\n\nЧудесатор`;
  try {
    if (navigator.share) {
      await navigator.share({title, text: payload});
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(payload);
      showToast("Текст скопирован");
    } else {
      window.prompt("Скопируй текст:", payload);
    }
  } catch (err) {
    if (err.name === "AbortError") return;
    showToast("Не удалось поделиться");
  }
}

function homeScreen() {
  currentScreen = "home";
  setActiveNav("home");
  app.innerHTML = `
    <section class="hero">
      <img src="assets/home.webp" alt="Приветливая Чудилка">
      <div class="speech">
        <h2>Привет! Я Чудилка.</h2>
        <p>Что выдать сегодня — послание, ритуальчик или волшебный пинок?</p>
      </div>
    </section>

    <section class="feature-grid">
      <button class="feature" data-screen="message"><span class="emoji">🔮</span>Послание на сегодня</button>
      <button class="feature" data-screen="ritual"><span class="emoji">🪄</span>Получить ритуальчик</button>
      <button class="feature" data-screen="kick"><span class="emoji">👟</span>Волшебный пинок</button>
      <button class="feature" data-screen="ask"><span class="emoji">🎱</span>Спросить Чудилку</button>
      <button class="feature" data-screen="favorites"><span class="emoji">💜</span>Избранное</button>
      <button class="feature" data-screen="diary"><span class="emoji">📖</span>Дневник чудес</button>
    </section>

    <button class="community-card" data-screen="community">
      <span class="community-icon">🎁</span>
      <span>
        <strong>Чудеса от тебя</strong>
        <small>Есть свой ритуальчик? Поделись, не жадничай!</small>
      </span>
      <span class="community-arrow">→</span>
    </button>

    <div class="quote-strip">Чудо — это не только событие. Это ещё и способ смотреть на день.</div>
    <div class="disclaimer">Приложение создано для развлечения, хорошего настроения и мягкой мотивации. В важных медицинских, юридических и финансовых вопросах опирайся на специалистов и факты.</div>
  `;
}

function messageScreen(message = messages[dateHash() % messages.length]) {
  currentScreen = "message";
  setActiveNav("");
  app.innerHTML = `
    ${screenHead("Послание на сегодня")}
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/message.webp" alt="Чудилка держит волшебное послание">
    </div>
    <div class="mascot-caption">Нашла! Оно пряталось между короной и хорошей новостью.</div>
    <article class="card">
      <span class="badge">Послание Чудилки</span>
      <h3>${escapeHtml(message.title)}</h3>
      <p>${escapeHtml(message.text)}</p>
      <div class="actions">
        <button class="primary" id="saveMessage">💜 Сохранить</button>
        <button class="secondary" id="shareMessage">↗ Поделиться</button>
        <button class="ghost" id="anotherMessage">✨ Мне очень надо ещё одно</button>
      </div>
    </article>
  `;
  document.getElementById("saveMessage").onclick = () => saveFavorite({type:"Послание", title:message.title, text:message.text});
  document.getElementById("shareMessage").onclick = () => shareText(message.title, message.text);
  document.getElementById("anotherMessage").onclick = () => {
    showToast("Ладно. Но это последнее. Наверное.");
    messageScreen(randomItem(messages));
  };
}

function ritualScreen(selected = null) {
  currentScreen = "ritual";
  setActiveNav("");
  const categories = ["Все", ...new Set(rituals.map(r => r.category))];
  const filtered = currentRitualCategory === "Все" ? rituals : rituals.filter(r => r.category === currentRitualCategory);
  const ritual = selected || randomItem(filtered);

  app.innerHTML = `
    ${screenHead("Получить ритуальчик")}
    <div class="chips">${categories.map(c => `<button class="chip ${c===currentRitualCategory?"active":""}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}</div>
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/ritual.webp" alt="Озорная Чудилка с волшебной палочкой">
    </div>
    <div class="mascot-caption">Палочка заряжена. Здравый смысл тоже взяла.</div>
    <article class="card">
      <span class="badge">${escapeHtml(ritual.category)}</span>
      <h3>${escapeHtml(ritual.title)}</h3>
      <p>${escapeHtml(ritual.steps)}</p>
      <div class="quote-strip">${escapeHtml(ritual.phrase)}</div>
      <div class="actions">
        <button class="primary" id="doneRitual">✨ Готово!</button>
        <button class="secondary" id="anotherRitual">🪄 Другой</button>
        <button class="ghost" id="saveRitual">💜 Сохранить</button>
        <button class="ghost" id="shareRitual">↗ Поделиться</button>
      </div>
    </article>
  `;
  document.querySelectorAll("[data-category]").forEach(btn => btn.onclick = () => {
    currentRitualCategory = btn.dataset.category;
    ritualScreen();
  });
  document.getElementById("doneRitual").onclick = () => {
    celebrate();
    showToast("Ритуал выполнен. Вселенная поставлена в известность!");
  };
  document.getElementById("anotherRitual").onclick = () => ritualScreen(randomItem(filtered));
  document.getElementById("saveRitual").onclick = () => saveFavorite({type:"Ритуальчик", title:ritual.title, text:ritual.steps, category:ritual.category});
  document.getElementById("shareRitual").onclick = () => shareText(ritual.title, ritual.steps);
}

function kickScreen(selected = null) {
  currentScreen = "kick";
  setActiveNav("");
  const states = ["Не могу начать","Всё откладываю","Боюсь","Нет сил","Не верю в себя","Нужен пинок посильнее","Нужен пинок понежнее"];
  const kick = selected || randomItem(kicks);

  app.innerHTML = `
    ${screenHead("Волшебный пинок")}
    <div class="chips">${states.map(s => `<button class="chip" data-state="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join("")}</div>
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/kick.webp" alt="Деловая Чудилка с крылатым кедом">
    </div>
    <div class="mascot-caption">Крылатый кед готов. Выбирай силу пинка.</div>
    <article class="card">
      <span class="badge">${escapeHtml(kick.state)}</span>
      <h3>Чудилка говорит:</h3>
      <p>${escapeHtml(kick.text)}</p>
      <div class="actions">
        <button class="primary" id="startNow">🚀 Начинаю сейчас</button>
        <button class="secondary" id="anotherKick">👟 Другой пинок</button>
        <button class="ghost" id="saveKick">💜 Сохранить</button>
      </div>
    </article>
  `;
  document.querySelectorAll("[data-state]").forEach(btn => btn.onclick = () => {
    const exact = kicks.find(k => k.state === btn.dataset.state) || randomItem(kicks);
    kickScreen(exact);
  });
  document.getElementById("startNow").onclick = () => {
    celebrate();
    showToast("Пять волшебных минут начались!");
  };
  document.getElementById("anotherKick").onclick = () => kickScreen(randomItem(kicks));
  document.getElementById("saveKick").onclick = () => saveFavorite({type:"Волшебный пинок", title:kick.state, text:kick.text});
}

function askScreen(answer = null) {
  currentScreen = "ask";
  setActiveNav("");
  app.innerHTML = `
    ${screenHead("Спросить Чудилку")}
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/ask.webp" alt="Загадочная Чудилка с хрустальным шаром">
    </div>
    <div class="mascot-caption">Сосредоточься на вопросе. Шар уже делает умное лицо.</div>
    <article class="card" style="text-align:center">
      <h3>${answer ? "Ответ Чудилки" : "Задай вопрос мысленно"}</h3>
      <p id="answerText">${answer ? escapeHtml(answer) : "Когда вопрос будет сформулирован, нажми кнопку. Чудилка обещает не подсматривать слишком внимательно."}</p>
      <div class="actions" style="justify-content:center">
        <button class="primary" id="getAnswer">${answer ? "Спросить ещё раз" : "Получить ответ"}</button>
        ${answer ? `<button class="ghost" id="saveAnswer">💜 Сохранить</button>` : ""}
      </div>
    </article>
    <div class="disclaimer">Ответы созданы для игры и хорошего настроения. Важные решения принимаешь ты.</div>
  `;
  document.getElementById("getAnswer").onclick = () => askScreen(randomItem(answers));
  if (answer) {
    document.getElementById("saveAnswer").onclick = () => saveFavorite({type:"Ответ Чудилки", title:"Ответ Чудилки", text:answer});
  }
}

function favoritesScreen() {
  currentScreen = "favorites";
  setActiveNav("favorites");
  app.innerHTML = `
    ${screenHead("Избранное")}
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/message.webp" alt="Чудилка бережёт избранное">
    </div>
    <div class="mascot-caption">Всё ценное храню в кармашке. Почти по алфавиту.</div>
    ${favorites.length ? `<div class="list">${favorites.map((f,i) => `
      <article class="list-item">
        <span class="badge">${escapeHtml(f.type)}</span>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.text)}</p>
        <div class="actions">
          <button class="ghost" data-share-fav="${i}">↗ Поделиться</button>
          <button class="danger" data-remove-fav="${i}">Удалить</button>
        </div>
      </article>`).join("")}</div>` : `<div class="empty">В кармашке пока пусто. Сохрани первое послание или ритуальчик 💜</div>`}
  `;
  document.querySelectorAll("[data-remove-fav]").forEach(btn => btn.onclick = () => {
    favorites.splice(Number(btn.dataset.removeFav),1);
    storage.set("chudesatorFavorites", favorites);
    favoritesScreen();
  });
  document.querySelectorAll("[data-share-fav]").forEach(btn => btn.onclick = () => {
    const f = favorites[Number(btn.dataset.shareFav)];
    shareText(f.title, f.text);
  });
}

function diaryScreen() {
  currentScreen = "diary";
  setActiveNav("diary");
  app.innerHTML = `
    ${screenHead("Дневник чудес")}
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/diary.webp" alt="Чудилка с карточкой для записи чудес">
    </div>
    <div class="mascot-caption">Хорошее надо замечать. Иначе оно решит, что его не видят.</div>
    <article class="card">
      <h3>Добавить маленькое чудо</h3>
      <form id="diaryForm" class="form-grid">
        <label for="diaryText">Что хорошего произошло?</label>
        <textarea id="diaryText" maxlength="500" required placeholder="Например: поступил неожиданный звонок, важное дело наконец завершено…"></textarea>
        <label for="diaryMood">Настроение</label>
        <select id="diaryMood">
          <option>😊 Радость</option>
          <option>😌 Спокойствие</option>
          <option>🥳 Восторг</option>
          <option>💪 Гордость за себя</option>
          <option>💜 Благодарность</option>
        </select>
        <button class="primary" type="submit">✨ Сохранить чудо</button>
      </form>
    </article>
    <div style="height:14px"></div>
    ${diary.length ? `<div class="list">${diary.map((d,i)=>`
      <article class="list-item">
        <span class="badge">${escapeHtml(d.date)} · ${escapeHtml(d.mood)}</span>
        <p>${escapeHtml(d.text)}</p>
        <button class="danger" data-remove-diary="${i}">Удалить</button>
      </article>`).join("")}</div>` : `<div class="empty">Здесь появятся замеченные тобой чудеса ✨</div>`}
  `;
  document.getElementById("diaryForm").onsubmit = e => {
    e.preventDefault();
    const text = document.getElementById("diaryText").value.trim();
    if (!text) return;
    diary.unshift({
      text,
      mood:document.getElementById("diaryMood").value,
      date:new Date().toLocaleDateString("ru-RU")
    });
    storage.set("chudesatorDiary", diary);
    celebrate();
    showToast("Чудо записано. Теперь оно официальное!");
    diaryScreen();
  };
  document.querySelectorAll("[data-remove-diary]").forEach(btn => btn.onclick = () => {
    diary.splice(Number(btn.dataset.removeDiary),1);
    storage.set("chudesatorDiary", diary);
    diaryScreen();
  });
}


function communityScreen() {
  currentScreen = "community";
  setActiveNav("");
  app.innerHTML = `
    ${screenHead("Чудеса от тебя")}
    <div class="emotion-stage">
      <img class="mascot-mini" src="assets/message.webp" alt="Чудилка собирает пользовательские чудеса">
    </div>
    <div class="mascot-caption">Я тут одна придумываю, придумываю… Делись своей чудесатостью!</div>

    <article class="card">
      <h3>Поделись, не жадничай</h3>
      <p>Создай свой ритуальчик, послание, волшебный пинок или смешной совет. Пока он сохранится только на твоём устройстве.</p>

      <form id="communityForm" class="form-grid">
        <label for="miracleType">Что присылаешь?</label>
        <select id="miracleType">
          <option>Ритуальчик</option>
          <option>Послание</option>
          <option>Волшебный пинок</option>
          <option>Смешной совет</option>
        </select>

        <label for="miracleTitle">Название</label>
        <input id="miracleTitle" maxlength="80" required placeholder="Например: Носки решительности">

        <label for="miracleCategory">Категория</label>
        <select id="miracleCategory">
          <option>Настроение</option>
          <option>Деньги и работа</option>
          <option>Желания</option>
          <option>Дом и уют</option>
          <option>Отношения</option>
          <option>Когда всё надоело</option>
          <option>Другое</option>
        </select>

        <label for="miracleText">Что нужно сделать или прочитать?</label>
        <textarea id="miracleText" maxlength="1000" required placeholder="Опиши ритуальчик, послание или совет…"></textarea>

        <label for="miraclePhrase">Волшебная фраза</label>
        <input id="miraclePhrase" maxlength="180" placeholder="Например: Система запущена!">

        <label for="miracleAuthor">Имя автора</label>
        <input id="miracleAuthor" maxlength="60" placeholder="Можно оставить пустым">

        <label class="check-row">
          <input id="miracleAnonymous" type="checkbox">
          <span>Сохранить анонимно</span>
        </label>

        <button class="primary" type="submit">✨ Сохранить у Чудилки</button>
      </form>
    </article>

    <div class="actions">
      <button class="secondary" data-screen="my-miracles">🎁 Мои чудеса (${userMiracles.length})</button>
    </div>

    <div class="disclaimer">Перед будущей публикацией в общей ленте пользовательские материалы будут проходить проверку на безопасность и корректность.</div>
  `;

  document.getElementById("communityForm").onsubmit = event => {
    event.preventDefault();

    const type = document.getElementById("miracleType").value;
    const title = document.getElementById("miracleTitle").value.trim();
    const category = document.getElementById("miracleCategory").value;
    const text = document.getElementById("miracleText").value.trim();
    const phrase = document.getElementById("miraclePhrase").value.trim();
    const anonymous = document.getElementById("miracleAnonymous").checked;
    const authorInput = document.getElementById("miracleAuthor").value.trim();

    if (!title || !text) {
      showToast("Название и описание не должны быть пустыми");
      return;
    }

    const miracle = {
      id: Date.now(),
      type,
      title,
      category,
      text,
      phrase,
      author: anonymous || !authorInput ? "Автор не указан" : authorInput,
      date: new Date().toLocaleDateString("ru-RU"),
      status: "Сохранено на устройстве"
    };

    userMiracles.unshift(miracle);
    storage.set("chudesatorUserMiracles", userMiracles);
    celebrate();
    showToast("Поймала! Чудилка спрятала твоё чудо в кармашек.");
    myMiraclesScreen();
  };
}

function myMiraclesScreen() {
  currentScreen = "my-miracles";
  setActiveNav("my-miracles");
  app.innerHTML = `
    ${screenHead("Мои чудеса")}
    <div class="actions" style="margin-bottom:16px">
      <button class="primary" data-screen="community">＋ Создать новое чудо</button>
    </div>

    ${userMiracles.length ? `
      <div class="list">
        ${userMiracles.map((item, index) => `
          <article class="list-item user-miracle">
            <div class="user-miracle-top">
              <span class="badge">${escapeHtml(item.type)} · ${escapeHtml(item.category)}</span>
              <span class="status-badge">${escapeHtml(item.status)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
            ${item.phrase ? `<div class="quote-strip">${escapeHtml(item.phrase)}</div>` : ""}
            <small class="author-line">${escapeHtml(item.author)} · ${escapeHtml(item.date)}</small>
            <div class="actions">
              <button class="ghost" data-user-share="${index}">↗ Поделиться</button>
              <button class="ghost" data-user-favorite="${index}">💜 В избранное</button>
              <button class="danger" data-user-delete="${index}">Удалить</button>
            </div>
          </article>
        `).join("")}
      </div>
    ` : `
      <div class="empty">
        Пока здесь тихо. Создай первый ритуальчик, послание или волшебный пинок 🎁
      </div>
    `}
  `;

  document.querySelectorAll("[data-user-delete]").forEach(button => {
    button.onclick = () => {
      const index = Number(button.dataset.userDelete);
      userMiracles.splice(index, 1);
      storage.set("chudesatorUserMiracles", userMiracles);
      showToast("Чудо удалено");
      myMiraclesScreen();
    };
  });

  document.querySelectorAll("[data-user-share]").forEach(button => {
    button.onclick = () => {
      const item = userMiracles[Number(button.dataset.userShare)];
      const body = `${item.text}${item.phrase ? `\n\n${item.phrase}` : ""}\n\nАвтор: ${item.author}`;
      shareText(item.title, body);
    };
  });

  document.querySelectorAll("[data-user-favorite]").forEach(button => {
    button.onclick = () => {
      const item = userMiracles[Number(button.dataset.userFavorite)];
      saveFavorite({
        type: `Моё: ${item.type}`,
        title: item.title,
        text: `${item.text}${item.phrase ? ` ${item.phrase}` : ""}`
      });
    };
  });
}

function catalogFavoriteItem(index) {
  if (currentCatalogTab === "Послания") {
    const m = messages[index];
    return m ? {type: "Послание", title: m.title, text: m.text} : null;
  }
  if (currentCatalogTab === "Ритуальчики") {
    const r = rituals[index];
    return r ? {type: "Ритуальчик", title: r.title, text: r.steps, category: r.category} : null;
  }
  if (currentCatalogTab === "Пинки") {
    const k = kicks[index];
    return k ? {type: "Волшебный пинок", title: k.state, text: k.text} : null;
  }
  const a = answers[index];
  return a ? {type: "Ответ Чудилки", title: "Ответ Чудилки", text: a} : null;
}

function catalogScreen() {
  currentScreen = "catalog";
  setActiveNav("catalog");
  const tabs = ["Послания","Ритуальчики","Пинки","Ответы"];
  let content = "";
  if (currentCatalogTab === "Послания") {
    content = messages.map((m, i) => `<article class="list-item"><span class="badge">Послание</span><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.text)}</p><button class="ghost" data-catalog-index="${i}">💜 Сохранить</button></article>`).join("");
  } else if (currentCatalogTab === "Ритуальчики") {
    content = rituals.map((r, i) => `<article class="list-item"><span class="badge">${escapeHtml(r.category)}</span><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.steps)}</p><button class="ghost" data-catalog-index="${i}">💜 Сохранить</button></article>`).join("");
  } else if (currentCatalogTab === "Пинки") {
    content = kicks.map((k, i) => `<article class="list-item"><span class="badge">${escapeHtml(k.state)}</span><p>${escapeHtml(k.text)}</p><button class="ghost" data-catalog-index="${i}">💜 Сохранить</button></article>`).join("");
  } else {
    content = answers.map((a, i) => `<article class="list-item"><span class="badge">Ответ Чудилки</span><p>${escapeHtml(a)}</p><button class="ghost" data-catalog-index="${i}">💜 Сохранить</button></article>`).join("");
  }
  app.innerHTML = `
    ${screenHead("Каталог")}
    <div class="catalog-tabs">${tabs.map(t=>`<button class="chip ${t===currentCatalogTab?"active":""}" data-tab="${t}">${t}</button>`).join("")}</div>
    <div class="list">${content}</div>
  `;
  document.querySelectorAll("[data-tab]").forEach(btn => btn.onclick = () => {
    currentCatalogTab = btn.dataset.tab;
    catalogScreen();
  });
  document.querySelectorAll("[data-catalog-index]").forEach(btn => btn.onclick = () => {
    const item = catalogFavoriteItem(Number(btn.dataset.catalogIndex));
    if (item) saveFavorite(item);
  });
}

function showScreen(screen) {
  const screens = {
    home:homeScreen,
    message:messageScreen,
    ritual:ritualScreen,
    kick:kickScreen,
    ask:askScreen,
    favorites:favoritesScreen,
    diary:diaryScreen,
    community:communityScreen,
    "my-miracles":myMiraclesScreen,
    catalog:catalogScreen
  };
  (screens[screen] || homeScreen)();
  window.scrollTo({top:0,behavior:"smooth"});
}

document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-screen]");
  if (trigger) showScreen(trigger.dataset.screen);
});

document.getElementById("homeLogo").onclick = () => showScreen("home");

setTimeout(() => {
  const splash = document.getElementById("splash");
  if (!splash) return;
  splash.classList.add("hidden");
  splash.setAttribute("aria-hidden", "true");
  splash.inert = true;
  setTimeout(() => splash.remove(), 500);
}, 1200);
showScreen("home");
