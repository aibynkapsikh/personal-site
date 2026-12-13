/* SITE_CONFIG: fill in what you are comfortable publishing. Empty values are hidden on the page. */
const SITE_CONFIG = {
  school:       { kk: "Махамбет атындағы орта мектеп", ru: "Средняя школа имени Махамбета", en: "Makhambet Secondary School" },
  achievements: {
    kk: ["Облыстық волейбол жарыстарында 1-орын", "Республикалық математика олимпиадасында 2-орын"],
    ru: ["1 место на областных соревнованиях по волейболу", "2 место на республиканской олимпиаде по математике"],
    en: ["1st place at a regional volleyball competition", "2nd place at the national mathematics olympiad"]
  },
  links: [                                           // only links with a url are shown
    { label: "GitHub",   url: "https://github.com/aibynkapsikh" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aibyn-kapsikh-b6b716353" },
    { label: "Email",    url: "mailto:aibynkapsikh77@gmail.com" }
  ]
};

const I18N = {
ru: {
  meta_title: "Aibyn Kapsikh — студент Information Systems, KBTU",
  meta_desc: "Личный сайт Айбына Капсиха: образование в KBTU, изученные предметы, учебные проекты и планы.",
  skip: "Перейти к содержимому", navLabel: "Основное меню", langLabel: "Язык сайта",
  nav_education: "Образование", nav_subjects: "Предметы", nav_projects: "Проекты", nav_interests: "Интересы", nav_plans: "Планы", nav_contact: "Контакты",
  hero_lead: "Студент третьего курса Information Systems в KBTU. Учусь превращать данные и код в продукты, которыми приятно пользоваться.",
  cta_projects: "Смотреть проекты", cta_contact: "Связаться",
  fact_year: "третий курс", fact_major: "специальность", fact_langs: "сайт на трёх языках",
  edu_text: "Казахстанско-Британский технический университет (KBTU), специальность Information Systems, 3 курс.",
  schoolLabel: "Предыдущая школа",
  subjects_title: "Предметы и темы", subjects_intro: "Курсы и темы, которые я изучал или изучаю.",
  tag_project: "Учебный проект",
  interests_text: "Меня интересуют веб-разработка, данные и сетевая безопасность. Играю в шахматы (рейтинг около 1200 Elo). Мне нравится работать с языками, поэтому сайт доступен на казахском, русском и английском.",
  ach_title: "Достижения",
  plans_text: "Продолжить учёбу на Information Systems, углубить веб-разработку и работу с данными и набирать практику на реальных проектах.",
  contact_text: "Выберите удобный способ связи. Телефон, адрес и оценки я не публикую.",
  privacy_title: "Конфиденциальность",
  privacy_text: "На сайте нет телефона, домашнего адреса, оценок и документов: публикуется только то, что я готов показать публично. Сайт не собирает данные посетителей, не использует cookies и не обращается к сторонним сервисам. Выбранный язык хранится только в вашем браузере.",
  footer_note: "Сделано с помощью ИИ-ассистента, проверено автором.",
  subjects: [
    ["Веб-разработка", "Создание веб-страниц и сайтов."],
    ["Python", "Основы программирования и скрипты."],
    ["SQL", "Базы данных и запросы."],
    ["Компьютерные сети", "DNS, DHCP, OSPF, NAT, IPv4/IPv6, TCP/UDP, Cisco IOS."],
    ["Cybersecurity Essentials (Cisco Networking Academy)", "Угрозы и атаки, защита сетей, беспроводные сети."],
    ["Software Engineering", "Требования, UML-моделирование, тестирование, работа с ИИ-инструментами."],
    ["Business Intelligence", "Использование данных для бизнес-решений."],
    ["Введение в компьютерную графику", "Основы компьютерной графики."],
    ["Business English", "Презентации, переговоры и деловое письмо."]
  ],
  projects: [
    ["UML-диаграммы системы регистрации на курсы", "Диаграммы последовательностей и классов для университетской системы регистрации на курсы, выполненные с помощью ИИ."],
    ["Отчёт по Business Intelligence", "Индивидуальный отчёт о том, как BI помогает предпринимателю принимать решения."],
    ["SWOT-анализ inDrive", "Командная презентация со SWOT-анализом inDrive для курса Business English."],
    ["Этот сайт", "Личный сайт на трёх языках, созданный по документированному процессу с ИИ-ассистентом."]
  ]
},
kk: {
  meta_title: "Aibyn Kapsikh — KBTU Information Systems студенті",
  meta_desc: "Айбын Капсихтың жеке сайты: KBTU-дағы білім, оқыған пәндер, оқу жобалары және жоспарлар.",
  skip: "Мазмұнға өту", navLabel: "Негізгі мәзір", langLabel: "Сайт тілі",
  nav_education: "Білім", nav_subjects: "Пәндер", nav_projects: "Жобалар", nav_interests: "Қызығушылықтар", nav_plans: "Жоспарлар", nav_contact: "Байланыс",
  hero_lead: "KBTU-дағы Information Systems мамандығының үшінші курс студенті. Деректер мен кодты пайдалануға ыңғайлы өнімдерге айналдыруды үйреніп жүрмін.",
  cta_projects: "Жобаларды көру", cta_contact: "Байланысу",
  fact_year: "үшінші курс", fact_major: "мамандық", fact_langs: "сайт үш тілде",
  edu_text: "Қазақстан-Британ техникалық университеті (KBTU), Information Systems мамандығы, 3-курс.",
  schoolLabel: "Бұрынғы мектеп",
  subjects_title: "Пәндер мен тақырыптар", subjects_intro: "Мен оқыған немесе оқып жатқан курстар мен тақырыптар.",
  tag_project: "Оқу жобасы",
  interests_text: "Мені веб-әзірлеу, деректер және желі қауіпсіздігі қызықтырады. Шахмат ойнаймын (рейтингім шамамен 1200 Elo). Тілдермен жұмыс істегенді жақсы көремін, сондықтан сайт қазақ, орыс және ағылшын тілдерінде жасалған.",
  ach_title: "Жетістіктер",
  plans_text: "Information Systems бойынша оқуды жалғастыру, веб-әзірлеу мен деректермен жұмыс дағдыларын тереңдету және нақты жобаларда тәжірибе жинау.",
  contact_text: "Қолайлы байланыс тәсілін таңдаңыз. Телефон нөмірін, мекенжайды және бағаларды жарияламаймын.",
  privacy_title: "Құпиялылық",
  privacy_text: "Сайтта телефон нөмірі, үй мекенжайы, бағалар және құжаттар жоқ: тек көпшілікке көрсетуге дайын ақпарат жарияланады. Сайт келушілердің деректерін жинамайды, cookie қолданбайды және сыртқы сервистерге жүгінбейді. Таңдалған тіл тек сіздің браузеріңізде сақталады.",
  footer_note: "AI көмекшісінің көмегімен жасалған, автор тексерген.",
  subjects: [
    ["Веб-әзірлеу", "Веб-беттер мен сайттар жасау."],
    ["Python", "Бағдарламалау негіздері және скрипттер."],
    ["SQL", "Дерекқорлар және сұраулар."],
    ["Компьютерлік желілер", "DNS, DHCP, OSPF, NAT, IPv4/IPv6, TCP/UDP, Cisco IOS."],
    ["Cybersecurity Essentials (Cisco Networking Academy)", "Қауіптер мен шабуылдар, желіні қорғау, сымсыз желілер."],
    ["Software Engineering", "Талаптар, UML-модельдеу, тестілеу, AI құралдарымен жұмыс."],
    ["Business Intelligence", "Деректерді бизнес шешімдері үшін пайдалану."],
    ["Компьютерлік графикаға кіріспе", "Компьютерлік графика негіздері."],
    ["Business English", "Презентация, келіссөз және іскерлік жазу."]
  ],
  projects: [
    ["Курсқа тіркелу жүйесінің UML диаграммалары", "Университеттің курсқа тіркелу жүйесіне арналған sequence және class диаграммалары, AI көмегімен жасалған."],
    ["Business Intelligence есебі", "Кәсіпкердің шешім қабылдауына BI қалай көмектесетіні туралы жеке есеп."],
    ["inDrive SWOT талдауы", "Business English курсына арналған inDrive компаниясының SWOT талдауы бойынша командалық презентация."],
    ["Осы сайт", "Үш тілде жасалған, процесі құжатталған жеке сайт."]
  ]
},
en: {
  meta_title: "Aibyn Kapsikh — Information Systems student at KBTU",
  meta_desc: "Personal website of Aibyn Kapsikh: education at KBTU, subjects studied, course projects and plans.",
  skip: "Skip to content", navLabel: "Main menu", langLabel: "Site language",
  nav_education: "Education", nav_subjects: "Subjects", nav_projects: "Projects", nav_interests: "Interests", nav_plans: "Plans", nav_contact: "Contact",
  hero_lead: "Third-year Information Systems student at KBTU. I'm learning to turn data and code into products that are pleasant to use.",
  cta_projects: "See projects", cta_contact: "Get in touch",
  fact_year: "third year", fact_major: "major", fact_langs: "site in three languages",
  edu_text: "Kazakh-British Technical University (KBTU), Information Systems, 3rd year.",
  schoolLabel: "Previous school",
  subjects_title: "Subjects and topics", subjects_intro: "Courses and topics I have studied or am studying.",
  tag_project: "Course project",
  interests_text: "I'm interested in web development, data and network security. I play chess (rating around 1200 Elo). I like working with languages, so this site is available in Kazakh, Russian and English.",
  ach_title: "Achievements",
  plans_text: "To continue my studies in Information Systems, deepen my web development and data skills, and gain practice on real projects.",
  contact_text: "Choose the way to reach me that suits you. I don't publish my phone number, address or grades.",
  privacy_title: "Privacy",
  privacy_text: "This site has no phone number, home address, grades or documents: only what I'm happy to show publicly. It doesn't collect visitor data, use cookies or call third-party services. Your chosen language is stored only in your browser.",
  footer_note: "Built with an AI assistant and reviewed by the author.",
  subjects: [
    ["Web development", "Building web pages and websites."],
    ["Python", "Programming fundamentals and scripts."],
    ["SQL", "Databases and queries."],
    ["Computer networks", "DNS, DHCP, OSPF, NAT, IPv4/IPv6, TCP/UDP, Cisco IOS."],
    ["Cybersecurity Essentials (Cisco Networking Academy)", "Threats and attacks, network security, wireless networks."],
    ["Software Engineering", "Requirements, UML modelling, testing, working with AI tools."],
    ["Business Intelligence", "Using data for business decisions."],
    ["Introduction to Graphics", "Fundamentals of computer graphics."],
    ["Business English", "Presentations, negotiations and business writing."]
  ],
  projects: [
    ["UML diagrams for a course registration system", "Sequence and class diagrams for a university course registration system, made with an AI-assisted workflow."],
    ["Business Intelligence report", "An individual report on how BI supports an entrepreneur's decisions."],
    ["inDrive SWOT analysis", "A team presentation with a SWOT analysis of inDrive for a Business English course."],
    ["This website", "A trilingual personal website built through a documented process with an AI assistant."]
  ]
}
};
