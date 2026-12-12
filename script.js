/* ===== ФОТО: можно заменить ссылки на свои файлы, например "images/hall.jpg" ===== */
const CDN = "https://static.tildacdn.ink/";
const PHOTOS = {
  logo: CDN + "tila3962-3431-4161-a332-326439613466/WhatsApp_Image_2026-.jpeg",
  hall: CDN + "tila3762-3266-4235-b462-613631623761/WhatsApp_Image_2026-.jpeg",
  machines: CDN + "tila3564-3534-4430-b162-396662343231/WhatsApp_Image_2026-.jpeg",
  cardio: CDN + "tila3033-6237-4132-b237-643362646134/WhatsApp_Image_2026-.jpeg",
  lockers: CDN + "tila6164-6436-4339-a130-363539343236/WhatsApp_Image_2026-.jpeg",
  lockers2: CDN + "tila3731-3930-4338-b138-346561336636/WhatsApp_Image_2026-.jpeg",
  showers: CDN + "tila6433-6461-4965-b961-333033313561/WhatsApp_Image_2026-.jpeg",
  sinks: CDN + "tila3038-3139-4434-b031-386632393439/WhatsApp_Image_2026-.jpeg",
  sauna: CDN + "tila6166-3263-4663-b962-393933636334/WhatsApp_Image_2026-.jpeg",
  s1: CDN + "tila6533-3664-4239-a536-363530656263/photo-1778828494354-.jpg",
  s2: CDN + "tila3836-3434-4661-b565-326565643830/photo-1734630341082-.jpg",
  s3: CDN + "tila3730-3630-4238-b235-643634386431/photo-1577992805669-.jpg",
  s4: CDN + "tila6234-3365-4366-a536-643261653363/photo-1570829460005-.jpg",
  s5: CDN + "tila3434-3664-4330-b862-663036333161/photo-1517836357463-.jpg",
  s6: CDN + "tila3534-3935-4539-b966-386662333562/photo-1758875570137-.jpg",
  tr1: CDN + "tila3736-3130-4437-b565-303536306164/photo-1571019614242-.jpg",
  tr2: CDN + "tila3064-6130-4436-b636-643136366336/photo-1648542036561-.jpg",
  tr3: CDN + "tila3262-3239-4434-b362-366337623233/photo-1733077151673-.jpg"
};

const PHONE = "994999350101";

/* ===== ТРЕНЕРЫ: впишите настоящие имена и номера ===== */
const TRAINERS = [
  { name: "", phone: PHONE, photo: "tr1", role: ["Силовые тренировки", "Güc məşqləri", "Strength training"] },
  { name: "", phone: PHONE, photo: "tr2", role: ["Кардио и функциональный тренинг", "Kardio və funksional məşqlər", "Cardio and functional training"] },
  { name: "", phone: PHONE, photo: "tr3", role: ["Программа и коррекция техники", "Proqram və texnikanın düzəldilməsi", "Programming and technique"] }
];

/* Каждый текст: [русский, azərbaycan, English] */
const T = {
  menu: ["Меню", "Menyu", "Menu"],
  close: ["Закрыть", "Bağla", "Close"],
  navAbout: ["О клубе", "Klub haqqında", "About"],
  navServices: ["Услуги", "Xidmətlər", "Services"],
  navPricing: ["Абонементы", "Abunəliklər", "Memberships"],
  navTrainers: ["Тренеры", "Məşqçilər", "Trainers"],
  navGallery: ["Галерея", "Qalereya", "Gallery"],
  navContacts: ["Контакты", "Əlaqə", "Contacts"],
  signUp: ["Записаться", "Yazıl", "Join"],
  h1a: ["Стань сильнее.", "Daha güclü ol.", "Get stronger."],
  h1b: ["Преодолей себя.", "Özünü keç.", "Beat yourself."],
  heroText: ["Тренируйся усерднее. Становись сильнее. Открой для себя пространство, созданное для преодоления собственных границ.", "Daha çox çalış. Daha güclü ol. Öz sərhədlərini aşmaq üçün yaradılmış məkanı kəşf et.", "Train harder. Get stronger. A space built for pushing past your limits."],
  seePlans: ["Посмотреть абонементы", "Abunəliklərə bax", "See memberships"],
  bookTraining: ["Записаться на тренировку", "Məşqə yazıl", "Book a session"],
  f1: ["Современное оборудование", "Müasir avadanlıq", "Modern equipment"],
  f2: ["Удобный график работы", "Rahat iş saatları", "Convenient hours"],
  f3: ["Разные варианты абонементов", "Müxtəlif abunəliklər", "Flexible memberships"],
  f4: ["Пространство для тренировок", "Geniş məşq sahəsi", "Room to train"],
  aboutH: ["Зал, созданный для силы", "Güc üçün yaradılmış zal", "A gym built for strength"],
  aboutText: ["Wolf Gym — фитнес-клуб в Баку: силовые тренажёры, кардиозона, свободные веса, раздевалки, душевые и сауна.", "Wolf Gym Bakıda fitnes klubudur: güc trenajorları, kardio zona, sərbəst çəkilər, soyunub-geyinmə otaqları, duşlar və sauna.", "Wolf Gym is a fitness club in Baku with strength machines, a cardio zone, free weights, locker rooms, showers and a sauna."],
  z1: ["Силовая зона", "Güc zonası", "Strength zone"],
  z1t: ["Профессиональные тренажёры для базовых и целевых движений всего тела.", "Bütün bədən üçün peşəkar trenajorlar.", "Professional machines for compound and isolation work."],
  z2: ["Кардио и свободные веса", "Kardio və sərbəst çəkilər", "Cardio and free weights"],
  z2t: ["Кардиотренажёры у панорамных окон и просторная зона свободных весов.", "Panoram pəncərələr qarşısında kardio trenajorlar və geniş sərbəst çəki zonası.", "Cardio machines by panoramic windows and a roomy free-weight area."],
  z3: ["Восстановление и гигиена", "Bərpa və gigiyena", "Recovery and hygiene"],
  z3t: ["Нумерованные шкафчики, душевые, сауна и чистые раздевалки.", "Nömrəli şkaflar, duşlar, sauna və təmiz soyunub-geyinmə otaqları.", "Numbered lockers, showers, sauna and clean changing rooms."],
  servicesH: ["Услуги", "Xidmətlər", "Services"],
  servicesText: ["Выберите тренировку под свою цель.", "Məqsədinə uyğun məşqi seç.", "Pick the training that fits your goal."],
  more: ["Подробнее", "Ətraflı", "Details"],
  pricingH: ["Абонементы и цены", "Abunəliklər və qiymətlər", "Memberships and prices"],
  included: ["Тренировочная программа и консультация тренера включены в стоимость. Нажмите на вариант, чтобы оформить его.", "Məşq proqramı və məşqçi məsləhəti qiymətə daxildir. Seçmək üçün variantın üzərinə klikləyin.", "A training plan and trainer consultation are included. Tap an option to sign up."],
  matchH: ["Подберите абонемент", "Abunəlik seçin", "Find your membership"],
  q1: ["Как часто будете ходить?", "Nə qədər tez-tez gələcəksiniz?", "How often will you train?"],
  q2: ["На какой срок?", "Hansı müddətə?", "For how long?"],
  q3: ["Бюджет", "Büdcə", "Budget"],
  few: ["Несколько раз в неделю", "Həftədə bir neçə dəfə", "A few times a week"],
  daily: ["Почти каждый день", "Demək olar hər gün", "Almost every day"],
  unsure: ["Пока не знаю", "Hələ bilmirəm", "Not sure yet"],
  t1: ["Один месяц", "Bir ay", "One month"],
  t3: ["3 месяца", "3 ay", "3 months"],
  t6: ["6 месяцев", "6 ay", "6 months"],
  t12: ["1 год", "1 il", "1 year"],
  fits: ["Вам подходят:", "Sizə uyğundur:", "Good options for you:"],
  noFit: ["В этот бюджет на такой срок вариантов нет. Самый доступный:", "Bu büdcəyə uyğun variant yoxdur. Ən sərfəlisi:", "Nothing fits that budget for this term. The cheapest is:"],
  trainersH: ["Наши тренеры", "Məşqçilərimiz", "Our trainers"],
  trainersText: ["Уточните время занятия по телефону или в WhatsApp.", "Məşq vaxtını telefonla və ya WhatsApp-da dəqiqləşdirin.", "Confirm your session time by phone or WhatsApp."],
  coach: ["Тренер Wolf Gym", "Wolf Gym məşqçisi", "Wolf Gym trainer"],
  write: ["Написать в WhatsApp", "WhatsApp-da yaz", "Message on WhatsApp"],
  galleryH: ["Галерея", "Qalereya", "Gallery"],
  all: ["Все", "Hamısı", "All"],
  gHall: ["Зал", "Zal", "Gym floor"],
  gMachines: ["Тренажёры", "Trenajorlar", "Machines"],
  gCardio: ["Кардиозона", "Kardio zona", "Cardio"],
  gLockers: ["Раздевалки", "Soyunub-geyinmə", "Locker rooms"],
  gShowers: ["Душевые", "Duşlar", "Showers"],
  gSauna: ["Сауна", "Sauna", "Sauna"],
  bookH: ["Запись на тренировку", "Məşqə yazılmaq", "Book a session"],
  bookText: ["Заполните форму — откроется WhatsApp с готовым сообщением, останется нажать «Отправить».", "Formu doldurun — WhatsApp hazır mesajla açılacaq, sadəcə göndərin.", "Fill in the form. WhatsApp opens with your message ready to send."],
  name: ["Имя и фамилия", "Ad və soyad", "Full name"],
  phone: ["Телефон", "Telefon", "Phone"],
  plan: ["Абонемент", "Abunəlik", "Membership"],
  day: ["Предпочитаемый день", "İstədiyiniz gün", "Preferred day"],
  time: ["Предпочитаемое время", "İstədiyiniz saat", "Preferred time"],
  comment: ["Комментарий", "Şərh", "Comment"],
  choose: ["Не выбрано", "Seçilməyib", "Not selected"],
  send: ["Отправить через WhatsApp", "WhatsApp ilə göndər", "Send via WhatsApp"],
  privacy: ["Данные передаются только в сообщении WhatsApp.", "Məlumatlar yalnız WhatsApp mesajında ötürülür.", "Your details are only shared in the WhatsApp message."],
  hello: ["Здравствуйте! Хочу записаться в Wolf Gym.", "Salam! Wolf Gym-ə yazılmaq istəyirəm.", "Hello! I'd like to join Wolf Gym."],
  contactsH: ["Контакты", "Əlaqə", "Contacts"],
  address: ["Адрес", "Ünvan", "Address"],
  landmark: ["Ориентир", "Yaxınlıq", "Landmark"],
  landmarkText: ["Метро Хэзи Асланова, напротив Bank of Baku", "Həzi Aslanov metrosu, Bank of Baku ilə üzbəüz", "Hazi Aslanov metro, opposite Bank of Baku"],
  hours: ["График работы", "İş saatları", "Opening hours"],
  hoursText: ["Пн–Сб 09:00–23:00, Вс 09:00–16:00", "B.e.–Şənbə 09:00–23:00, Bazar 09:00–16:00", "Mon–Sat 09:00–23:00, Sun 09:00–16:00"],
  openIn: ["Построить маршрут:", "Marşrut qur:", "Get directions:"]
};

const SERVICES = [
  ["s1", ["Тренажёрный зал", "Trenajor zalı", "Gym training"], ["Оборудование для свободных и базовых движений и функционального тренинга.", "Sərbəst, baza və funksional hərəkətlər üçün avadanlıq.", "Equipment for free-weight, compound and functional training."], ["Движения подбираются под ваш уровень: безопасная техника, постепенная нагрузка и отдых между подходами.", "Hərəkətlər səviyyənizə uyğun seçilir: təhlükəsiz texnika, tədrici yük və istirahət.", "Matched to your level: safe technique, gradual load and proper rest."]],
  ["s2", ["Кардиотренировки", "Kardio məşqlər", "Cardio"], ["Кардио разной интенсивности и темпа.", "Müxtəlif intensivlikdə kardio.", "Cardio at different intensities and paces."], ["Короткие и длинные интервалы можно чередовать — это тренирует сердце и ноги.", "Qısa və uzun intervalları növbələşdirmək olar.", "Alternate short and long intervals for heart and legs."]],
  ["s3", ["Силовые тренировки", "Güc məşqləri", "Strength"], ["Спланированные нагрузки, периодизация и подсчёт повторений.", "Planlı yük, periodizasiya və təkrarların sayı.", "Planned load, periodisation and tracked reps."], ["Для каждого цикла планируются вес, повторения и техника.", "Hər dövr üçün çəki, təkrar və texnika planlanır.", "Weight, reps and technique are planned for every cycle."]],
  ["s4", ["Работа на тренажёрах", "Trenajorlarla iş", "Machine work"], ["Настройка тренажёров под конкретные группы мышц.", "Konkret əzələ qrupları üçün trenajor tənzimlənməsi.", "Machines set up for specific muscle groups."], ["Сиденье и угол подстраиваются под ваше телосложение.", "Oturacaq və bucaq bədən quruluşunuza uyğunlaşdırılır.", "Seat and angle are adjusted to your build."]],
  ["s5", ["Тренировочная программа", "Məşq proqramı", "Training plan"], ["Программа под цель: подходы, рабочий вес и техника.", "Məqsədə uyğun proqram: yanaşmalar, işçi çəki və texnika.", "A plan for your goal: sets, working weight and technique."], ["Разбита по дням недели, легко адаптируется под вас.", "Həftənin günlərinə bölünür və asanlıqla uyğunlaşdırılır.", "Split by weekday and easy to adapt."]],
  ["s6", ["Консультация тренера", "Məşqçi məsləhəti", "Trainer consultation"], ["Рекомендации по старту и обсуждение целей.", "Başlanğıc üçün tövsiyələr və məqsədlərin müzakirəsi.", "Advice on getting started and a talk about goals."], ["Разберёте технику, план нагрузки и цели.", "Texnika, yük planı və məqsədləri müzakirə edəcəksiniz.", "Go through technique, load plan and goals."]]
];

/* ===== ЦЕНЫ: [id, срок в месяцах, посещения (0 = безлимит), цена, студентам] ===== */
const PLANS = [
  ["p1", 1, 1, 8], ["p2", 1, 12, 50], ["p3", 1, 0, 60], ["st", 1, 0, 50, true],
  ["p4", 3, 12, 120], ["p5", 3, 30, 140],
  ["p6", 6, 12, 220], ["p7", 6, 30, 260],
  ["p8", 12, 12, 350], ["p9", 12, 30, 400]
].map(([id, term, visits, price, student]) => ({ id, term, visits, price, student }));

const GALLERY = [["hall","gHall"],["machines","gMachines"],["cardio","gCardio"],["lockers","gLockers"],["lockers2","gLockers"],["showers","gShowers"],["sinks","gShowers"],["sauna","gSauna"]];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
let lang = 0, filter = "all";
const LANGS = ["ru", "az", "en"];
const t = (k) => T[k][lang];
const wa = (text, phone = PHONE) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

function planName(p) {
  if (p.student) return ["Студенческий безлимит", "Tələbə üçün limitsiz", "Student unlimited"][lang];
  if (!p.visits) return ["Безлимит", "Limitsiz", "Unlimited"][lang];
  if (p.visits === 1) return ["1 посещение", "1 giriş", "1 visit"][lang];
  return p.visits + [" посещений", " giriş", " visits"][lang];
}
const termName = (p) => t("t" + p.term);
const fullName = (p) => `${planName(p)}, ${termName(p)} — ${p.price} AZN`;
const planButton = (p) => `<button type="button" class="row" data-plan="${p.id}"><span>${planName(p)}</span><b>${p.price} AZN</b></button>`;

function renderMatch() {
  const f = new FormData($("#match"));
  const term = +f.get("term"), budget = +f.get("budget"), freq = f.get("freq");
  const inTerm = PLANS.filter((p) => p.term === term);
  const byFreq = inTerm.filter((p) =>
    freq === "few" ? p.visits === 12 : freq === "daily" ? p.visits === 0 || p.visits === 30 : true);
  const fit = byFreq.filter((p) => p.price <= budget);
  const list = fit.length ? fit : [[...byFreq].sort((a, b) => a.price - b.price)[0]];
  $("#matchResult").innerHTML = `<p>${t(fit.length ? "fits" : "noFit")}</p>` + list.map(planButton).join("");
}

function fillTimes() {
  const day = $("#bookForm [name=day]").value;
  const sunday = day && new Date(day + "T12:00").getDay() === 0;
  const old = $("#timeSelect").value;
  let html = `<option value="">${t("choose")}</option>`;
  for (let h = 9; h <= (sunday ? 15 : 22); h++) {
    const v = String(h).padStart(2, "0") + ":00";
    html += `<option${v === old ? " selected" : ""}>${v}</option>`;
  }
  $("#timeSelect").innerHTML = html;
}

function applyFilter() {
  $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === filter));
  $$("#photos button").forEach((b) => (b.hidden = filter !== "all" && b.dataset.cat !== filter));
}

function render() {
  document.documentElement.lang = LANGS[lang];
  $$("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === LANGS[lang]));

  $("#serviceList").innerHTML = SERVICES.map(([img, title, text, more]) => `
    <article><img src="${PHOTOS[img]}" alt="" loading="lazy"><h3>${title[lang]}</h3><p>${text[lang]}</p>
    <details><summary>${t("more")}</summary><p>${more[lang]}</p></details></article>`).join("");

  $("#plans").innerHTML = [1, 3, 6, 12].map((m) =>
    `<div class="group"><h3>${t("t" + m)}</h3>${PLANS.filter((p) => p.term === m).map(planButton).join("")}</div>`).join("");

  $("#trainerList").innerHTML = TRAINERS.map((c) => `
    <article><img src="${PHOTOS[c.photo]}" alt="" loading="lazy"><h3>${c.name || t("coach")}</h3><p>${c.role[lang]}</p>
    <a class="btn line" href="${wa(t("hello") + " " + c.role[lang], c.phone)}" target="_blank" rel="noopener">${t("write")}</a></article>`).join("");

  $("#filters").innerHTML = ["all", ...new Set(GALLERY.map((g) => g[1]))].map((k) =>
    `<button type="button" data-f="${k}">${t(k)}</button>`).join("");
  $("#photos").innerHTML = GALLERY.map(([img, k]) =>
    `<button type="button" data-cat="${k}"><img src="${PHOTOS[img]}" alt="${t(k)}" loading="lazy"></button>`).join("");
  applyFilter();

  const selected = $("#planSelect").value;
  $("#planSelect").innerHTML = `<option value="">${t("choose")}</option>` +
    PLANS.map((p) => `<option value="${p.id}">${fullName(p)}</option>`).join("");
  $("#planSelect").value = selected;
  fillTimes();
  renderMatch();
}

$$("[data-img]").forEach((el) => (el.src = PHOTOS[el.dataset.img]));

const place = encodeURIComponent("Wolf Gym, Məhəmməd Hadi 465, Bakı");
$("#mapLinks").innerHTML = [
  ["Google Maps", `https://www.google.com/maps/search/?api=1&query=${place}`],
  ["Apple Maps", `https://maps.apple.com/?q=${place}`],
  ["Waze", `https://waze.com/ul?q=${place}&navigate=yes`],
  ["2GIS", `https://2gis.az/baku/search/${place}`]
].map(([n, u]) => `<a class="btn line" href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");

document.addEventListener("click", (e) => {
  const el = e.target.closest("button, nav a");
  if (!el) return;
  if (el.dataset.lang) {
    lang = LANGS.indexOf(el.dataset.lang);
    try { localStorage.setItem("lang", el.dataset.lang); } catch {}
    render();
  }
  if (el.dataset.plan) {
    $("#planSelect").value = el.dataset.plan;
    $("#book").scrollIntoView();
    $("#bookForm [name=name]").focus({ preventScroll: true });
  }
  if (el.dataset.f) { filter = el.dataset.f; applyFilter(); }
  if (el.dataset.cat) {
    const img = el.querySelector("img");
    $("#viewer img").src = img.src;
    $("#viewer img").alt = img.alt;
    $("#viewer").showModal();
  }
  if (el.matches(".burger")) {
    el.setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
  } else if (el.matches("nav a")) {
    $("#nav").classList.remove("open");
    $(".burger").setAttribute("aria-expanded", "false");
  }
});

$("#match").addEventListener("change", renderMatch);
$("#match").addEventListener("submit", (e) => e.preventDefault());
$("#bookForm [name=day]").addEventListener("change", fillTimes);
$("#bookForm [name=day]").min = new Date().toLocaleDateString("sv");

$("#bookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const p = PLANS.find((x) => x.id === f.get("plan"));
  const lines = [t("hello"), `${t("name")}: ${f.get("name")}`, `${t("phone")}: ${f.get("phone")}`];
  if (p) lines.push(`${t("plan")}: ${fullName(p)}`);
  for (const k of ["day", "time", "comment"]) if (f.get(k)) lines.push(`${t(k)}: ${f.get(k)}`);
  window.open(wa(lines.join("\n")), "_blank", "noopener");
});

try { lang = Math.max(0, LANGS.indexOf(localStorage.getItem("lang"))); } catch {}
render();
