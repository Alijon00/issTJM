import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      // Навигация
      Home: "Home",
      About: "About us",
      Gallery: "Gallery",
      Planetarium: "Planetarium",
      Mission:"Mission",
      Description: "This is a demo site",

      // Header
      header: {
        hi: "HI, WE ARE THE ISS.",
        subtitle: "A SPACE STATION ORBITING EARTH",
        description: "BUILT FOR SCIENCE & EXPLORATION",
        button: "Change Theme",
      },

      // Home
      home: {
        stationName: "International Space Station",
        stationDescription: "A hub for science, research & human spaceflight.",
        missionTitle: "MISSION",
        missionSubtitle: "Science, technology & international cooperation",
        orbitSinceTitle: "IN ORBIT SINCE",
        orbitSinceDate: "1998 / 20 November",
        crewExperienceTitle: "CREW EXPERIENCE",
        crewExperienceText: "240+ astronauts from 19 countries",
        builtByTitle: "BUILT BY",
        builtByText: "NASA, Roscosmos, ESA, JAXA, CSA",
        achievements: {
          modules: "Science Modules & Experiments",
          years: "Years in Orbit",
          astronauts: "Astronauts Visited",
        },
      },

      aboutTitle: "ABOUT ISS",
      aboutSubtitle: "25 Years of International Cooperation in Space",
      firstModuleYear: "1998",
      firstModuleText: "First Module Launched",
      astronautsVisited: "420+",
      astronautsText: "Astronauts Visited",
      partnerNations: "15",
      partnerNationsText: "Partner Nations",
      researchExperiments: "3000+",
      researchExperimentsText: "Research Experiments",

      // Timeline
      timeline: {
        title: "HISTORICAL TIMELINE",
        1998: {
          event: "First module Zarya launched",
          detail: "Beginning of ISS assembly",
        },
        2000: {
          event: "First expedition crew",
          detail: "Continuous human presence begins",
        },
        2008: {
          event: "Columbus laboratory added",
          detail: "ESA joins permanent research",
        },
        2011: {
          event: "Final shuttle mission",
          detail: "Completion of US assembly",
        },
        2020: {
          event: "Commercial Crew Program",
          detail: "New era of space transportation",
        },
        2023: {
          event: "25 years in orbit",
          detail: "Celebrating quarter century",
        },
      },

      // Gallery - ПЕРЕМЕСТИ СЮДА (на тот же уровень что и timeline)
      gallery: {
        title: "ISS GALLERY",
        subtitle: "25 Years of International Space Station",
        subtitle1: "ISS MK D",
        subtitle2: "1998 - 2023",
        subtitle3: "INTERNATIONAL COOPERATION",
        categories: {
          all: "All",
          station: "Station",
          astronauts: "Astronauts",
          science: "Science",
          earth: "Earth",
        },
        credit: "Credit",
        footer: "International Space Station • 25 Years of Discovery",
      },

      // Achievements
      achievementsTitle: "KEY ACHIEVEMENTS",
      achievementsList: [
        {
          icon: "🔬",
          title: "Scientific Research",
          description:
            "Over 3,000 experiments conducted across multiple disciplines",
        },
        {
          icon: "🌍",
          title: "Earth Observation",
          description:
            "Monitoring climate change and natural disasters from unique vantage point",
        },
        {
          icon: "🧬",
          title: "Medical Advances",
          description:
            "Breakthroughs in disease research and medical technology development",
        },
        {
          icon: "🚀",
          title: "Technology Innovation",
          description:
            "Development of new materials, systems, and space technologies",
        },
      ],

      // FuturePlans
      futurePlansTitle: "FUTURE OF ISS",
      futurePlansList: [
        {
          icon: "🛰️",
          title: "Extended Operations",
          description:
            "ISS operations confirmed through 2030, with potential extension beyond",
        },
        {
          icon: "🌙",
          title: "Lunar Gateway",
          description:
            "ISS experience contributing to development of lunar orbit station",
        },
        {
          icon: "🔴",
          title: "Mars Missions",
          description:
            "Research on ISS directly supporting future human missions to Mars",
        },
        {
          icon: "🏢",
          title: "Commercial Expansion",
          description:
            "Growing role of commercial partners in space station operations",
        },
      ],

      // InternationalPartners
      partnersTitle: "INTERNATIONAL PARTNERS",
      partners: {
        nasa: {
          name: "NASA",
          country: "United States",
          role: "Program management and major modules",
        },
        roscosmos: {
          name: "Roscosmos",
          country: "Russia",
          role: "Core modules and crew transportation",
        },
        esa: {
          name: "ESA",
          country: "European Space Agency",
          role: "Columbus laboratory and ATV",
        },
        jaxa: {
          name: "JAXA",
          country: "Japan",
          role: "Kibo laboratory and HTV cargo",
        },
        csa: {
          name: "CSA",
          country: "Canada",
          role: "Mobile Servicing System and robotics",
        },
      },

      // Mission & Vision
      missionVision: {
        title: "MISSION & VISION",
        mission: {
          title: "Our Mission",
          description:
            "The International Space Station serves as an unprecedented laboratory for scientific research and technological development in microgravity. It enables long-term human presence in space and serves as a stepping stone for future exploration missions to the Moon and Mars.",
        },
        vision: {
          title: "Our Vision",
          description:
            "To maintain a continuous human presence in space for peaceful purposes, foster international cooperation, advance scientific knowledge, and inspire the next generation of explorers, scientists, and engineers worldwide.",
        },
      },
planetarium: {
        title: "SYSTEM_OS v.2.6",
        subtitle: "DEEP SPACE EXPLORER",
        distance: "DISTANCE:",
        readFact: "INTERESTING FACT:",
      },
      // EN ПЛАНЕТЫ
      mercury: { 
        name: "MERCURY", 
        desc: "The smallest planet in our solar system and closest to the Sun—is only slightly larger than Earth's Moon.", 
        mass: "3.285 × 10^23 kg", gravity: "3.7 m/s²", temp: "167°C",
        fact: "A day on Mercury lasts 59 Earth days, but a year is only 88 days!"
      },
      venus: { 
        name: "VENUS", 
        desc: "Spinning in the opposite direction to most planets, Venus is the hottest world in our solar system.", 
        mass: "4.867 × 10^24 kg", gravity: "8.87 m/s²", temp: "464°C",
        fact: "Its atmosphere is so thick that the Sun looks like a smear of light from the surface."
      },
      earth: { 
        name: "EARTH", 
        desc: "Our home planet is the only place we know of so far that’s inhabited by living things.", 
        mass: "5.972 × 10^24 kg", gravity: "9.8 m/s²", temp: "15°C",
        fact: "Earth is the only planet not named after a god."
      },
      mars: { 
        name: "MARS", 
        desc: "The Red Planet is a dusty, cold, desert world with a very thin atmosphere.", 
        mass: "6.39 × 10^23 kg", gravity: "3.71 m/s²", temp: "-65°C",
        fact: "Mars is home to Olympus Mons, the largest volcano in the entire solar system."
      },
      jupiter: { 
        name: "JUPITER", 
        desc: "Jupiter is more than twice as massive as the other planets of our solar system combined.", 
        mass: "1.898 × 10^27 kg", gravity: "24.79 m/s²", temp: "-110°C",
        fact: "The Great Red Spot is a giant storm that has been raging for over 300 years."
      },
      saturn: { 
        name: "SATURN", 
        desc: "Adorned with a dazzling system of icy rings, Saturn is unique in our solar system.", 
        mass: "5.683 × 10^26 kg", gravity: "10.44 m/s²", temp: "-140°C",
        fact: "Saturn is so light that it would float if you put it in a giant bathtub of water."
      },
      uranus: { 
        name: "URANUS", 
        desc: "Uranus is an ice giant. It gets its blue-green color from methane gas in the atmosphere.", 
        mass: "8.681 × 10^25 kg", gravity: "8.69 m/s²", temp: "-195°C",
        fact: "It rotates on its side at nearly a 90-degree angle, like a rolling ball."
      },
      neptune: { 
        name: "NEPTUNE", 
        desc: "Dark, cold, and whipped by supersonic winds, Neptune is the last of the hydrogen and helium gas giants.", 
        mass: "1.024 × 10^26 kg", gravity: "11.15 m/s²", temp: "-201°C",
        fact: "Neptune was the first planet located through mathematical calculations rather than a telescope."
      },
    },
  },

  ru: {
    translation: {
      // Navbar
      Home: "Главная",
      About: "О нас",
      Gallery: "Галерея",
      Planetarium: "Планетарий",
      Mission:"Миссия",
      Description: "Это демонстрационный сайт",

      header: {
        hi: "ПРИВЕТ, МЫ МКС.",
        subtitle: "Космическая станция на орбите Земли",
        description: "ПОСТРОЕНА ДЛЯ НАУКИ И ИССЛЕДОВАНИЙ",
        button: "Поменять фон",
      },

      home: {
        stationName: "Международная космическая станция",
        stationDescription: "Центр науки, исследований и пилотируемых полётов",
        missionTitle: "МИССИЯ",
        missionSubtitle: "Наука, технологии и международное сотрудничество",
        orbitSinceTitle: "НА ОРБИТЕ С",
        orbitSinceDate: "1998 / 20 ноября",
        crewExperienceTitle: "ЭКИПАЖ",
        crewExperienceText: "Более 240 астронавтов из 19 стран",
        builtByTitle: "ПОСТРОЕНА",
        builtByText: "NASA, Роскосмос, ESA, JAXA, CSA",
        achievements: {
          modules: "Научные модули и эксперименты",
          years: "Лет на орбите",
          astronauts: "Посещавшие астронавты",
        },
      },

      // AboutHeader
      aboutTitle: "О МКС",
      aboutSubtitle: "25 лет международного сотрудничества в космосе",
      firstModuleYear: "1998",
      firstModuleText: "Запуск первого модуля",
      astronautsVisited: "420+",
      astronautsText: "Посещавшие астронавты",
      partnerNations: "15",
      partnerNationsText: "Страны-партнёры",
      researchExperiments: "3000+",
      researchExperimentsText: "Научные эксперименты",

      // Timeline
      timeline: {
        title: "ИСТОРИЧЕСКАЯ ХРОНОЛОГИЯ",
        1998: {
          event: "Запуск первого модуля «Заря»",
          detail: "Начало сборки МКС",
        },
        2000: {
          event: "Первая экспедиция",
          detail: "Начало постоянного присутствия людей",
        },
        2008: {
          event: "Добавлена лаборатория «Коламбус»",
          detail: "ЕКА присоединяется к постоянным исследованиям",
        },
        2011: {
          event: "Последняя миссия шаттла",
          detail: "Завершение американской сборки",
        },
        2020: {
          event: "Программа Commercial Crew",
          detail: "Новая эра космических перевозок",
        },
        2023: {
          event: "25 лет на орбите",
          detail: "Четверть века в космосе",
        },
      },

      // Gallery - ПЕРЕМЕСТИ СЮДА (на тот же уровень что и timeline)
      gallery: {
        title: "ГАЛЕРЕЯ МКС",
        subtitle: "25 лет Международной космической станции",
        subtitle1: "МКС MK D",
        subtitle2: "1998 - 2023",
        subtitle3: "МЕЖДУНАРОДНОЕ СОТРУДНИЧЕСТВО",
        categories: {
          all: "Все",
          station: "Станция",
          astronauts: "Космонавты",
          science: "Наука",
          earth: "Земля",
        },
        credit: "Автор",
        footer: "Международная космическая станция • 25 лет открытий",
      },

      // Achievements
      achievementsTitle: "КЛЮЧЕВЫЕ ДОСТИЖЕНИЯ",
      achievementsList: [
        {
          icon: "🔬",
          title: "Научные исследования",
          description: "Более 3 000 экспериментов проведено в разных областях",
        },
        {
          icon: "🌍",
          title: "Наблюдение Земли",
          description:
            "Мониторинг изменений климата и природных катастроф с уникальной точки обзора",
        },
        {
          icon: "🧬",
          title: "Медицинские достижения",
          description:
            "Прорывы в исследовании болезней и разработке медицинских технологий",
        },
        {
          icon: "🚀",
          title: "Технологические инновации",
          description:
            "Разработка новых материалов, систем и космических технологий",
        },
      ],

      // FuturePlans
      futurePlansTitle: "БУДУЩЕЕ МКС",
      futurePlansList: [
        {
          icon: "🛰️",
          title: "Продление операций",
          description:
            "Операции МКС подтверждены до 2030 года с возможностью продления",
        },
        {
          icon: "🌙",
          title: "Лунный шлюз",
          description:
            "Опыт МКС используется для разработки станции на орбите Луны",
        },
        {
          icon: "🔴",
          title: "Миссии на Марс",
          description:
            "Исследования на МКС напрямую поддерживают будущие пилотируемые миссии на Марс",
        },
        {
          icon: "🏢",
          title: "Коммерческое расширение",
          description:
            "Растущая роль коммерческих партнёров в операциях станции",
        },
      ],

      // InternationalPartners
      partnersTitle: "МЕЖДУНАРОДНЫЕ ПАРТНЕРЫ",
      partners: {
        nasa: {
          name: "NASA",
          country: "США",
          role: "Управление программой и основные модули",
        },
        roscosmos: {
          name: "Роскосмос",
          country: "Россия",
          role: "Основные модули и транспортировка экипажа",
        },
        esa: {
          name: "ESA",
          country: "Европейское космическое агентство",
          role: "Лаборатория Columbus и ATV",
        },
        jaxa: {
          name: "JAXA",
          country: "Япония",
          role: "Лаборатория Kibo и груз HTV",
        },
        csa: {
          name: "CSA",
          country: "Канада",
          role: "Система мобильного обслуживания и робототехника",
        },
      },

      // Mission & Vision
      missionVision: {
        title: "МИССИЯ И ВИДЕНИЕ",
        mission: {
          title: "Наша миссия",
          description:
            "МКС служит беспрецедентной лабораторией для научных исследований и технологических разработок в условиях микрогравитации. Она обеспечивает длительное присутствие человека в космосе и является ступенью для будущих миссий на Луну и Марс.",
        },
        vision: {
          title: "Наше видение",
          description:
            "Поддерживать непрерывное человеческое присутствие в космосе в мирных целях, способствовать международному сотрудничеству, продвигать научные знания и вдохновлять новое поколение исследователей, ученых и инженеров по всему миру.",
        },
      },
     planetarium: {
        title: "SYSTEM_OS v.2.6",
        subtitle: "ИССЛЕДОВАТЕЛЬ КОСМОСА",
        distance: "РАССТОЯНИЕ:",
        readFact: "ИНТЕРЕСНЫЙ ФАКТ:",
      },
      // RU ПЛАНЕТЫ
      mercury: { 
        name: "МЕРКУРИЙ", 
        desc: "Самая маленькая планета в нашей системе и самая близкая к Солнцу — лишь немногим больше Луны.", 
        mass: "3.285 × 10^23 кг", gravity: "3.7 м/с²", temp: "167°C",
        fact: "Сутки на Меркурии длятся 59 земных дней, а год — всего 88 дней!"
      },
      venus: { 
        name: "ВЕНЕРА", 
        desc: "Венера вращается в обратную сторону и является самой горячей планетой в нашей системе.", 
        mass: "4.867 × 10^24 кг", gravity: "8.87 м/с²", temp: "464°C",
        fact: "Давление на поверхности такое мощное, что оно раздавило бы подводную лодку."
      },
      earth: { 
        name: "ЗЕМЛЯ", 
        desc: "Наша родная планета — единственное известное нам место, населенное живыми существами.", 
        mass: "5.972 × 10^24 кг", gravity: "9.8 м/с²", temp: "15°C",
        fact: "Земля — единственная планета, не названная в честь бога."
      },
      mars: { 
        name: "МАРС", 
        desc: "Красная планета — это пыльный, холодный пустынный мир с очень разреженной атмосферой.", 
        mass: "6.39 × 10^23 кг", gravity: "3.71 м/с²", temp: "-65°C",
        fact: "На Марсе находится Олимп — самый высокий вулкан во всей Солнечной системе."
      },
      jupiter: { 
        name: "ЮПИТЕР", 
        desc: "Юпитер более чем в два раза массивнее всех остальных планет нашей системы вместе взятых.", 
        mass: "1.898 × 10^27 кг", gravity: "24.79 м/с²", temp: "-110°C",
        fact: "Большое Красное Пятно — это гигантский шторм, который бушует уже более 300 лет."
      },
      saturn: { 
        name: "САТУРН", 
        desc: "Украшенный ослепительной системой ледяных колец, Сатурн уникален для нашей системы.", 
        mass: "5.683 × 10^26 кг", gravity: "10.44 м/с²", temp: "-140°C",
        fact: "Сатурн настолько легкий, что он мог бы плавать в огромной ванне с водой."
      },
      uranus: { 
        name: "УРАН", 
        desc: "Уран — ледяной гигант. Своим сине-зеленым цветом он обязан метану в атмосфере.", 
        mass: "8.681 × 10^25 кг", gravity: "8.69 м/с²", temp: "-195°C",
        fact: "Уран вращается «на боку» — его ось наклонена почти на 90 градусов."
      },
      neptune: { 
        name: "НЕПТУН", 
        desc: "Темный, холодный и обдуваемый сверхзвуковыми ветрами, Нептун — последний газовый гигант.", 
        mass: "1.024 × 10^26 кг", gravity: "11.15 м/с²", temp: "-201°C",
        fact: "Нептун был обнаружен с помощью математики раньше, чем его увидели в телескоп."
      },
    },
  },

  tg: {
    translation: {
      // Навигация
      Home: "Асосӣ",
      About: "Дар бораи мо",
      Gallery: "Галерея",
      Planetarium: "Планетарий",
      Mission:"Рисолат",
      Description: "Ин сайти намунавӣ аст",

      // Header
      header: {
        hi: "САЛОМ, МО ИКБ (Истгоҳи кайҳонии байналмилалӣ).",
        subtitle: "ИСТГОҲИ КАЙҲОНӢ ДАР ОРБИТАИ ЗАМИН",
        description: "БАРОИ ИЛМ ВА ТАДҚИҚОТ СОХТА ШУДААСТ",
        button: "Ивази замина",
      },

      // Home
      home: {
        stationName: "Истгоҳи кайҳонии байналмилалӣ",
        stationDescription: "Маркази илм, тадқиқот ва парвозҳои идорашаванда.",
        missionTitle: "МИССИЯ",
        missionSubtitle: "Илм, технология ва ҳамкории байналмилалӣ",
        orbitSinceTitle: "ДАР ОРБИТА АЗ",
        orbitSinceDate: "1998 / 20 ноябр",
        crewExperienceTitle: "ТАҶРИБАИ ЭКИПАЖ",
        crewExperienceText: "240+ кайҳоннавард аз 19 кишвар",
        builtByTitle: "СОХТА ШУДААСТ АЗ ҶОНИБИ",
        builtByText: "NASA, Роскосмос, ESA, JAXA, CSA",
        achievements: {
          modules: "Модулҳои илмӣ ва таҷрибаҳо",
          years: "Сол дар орбита",
          astronauts: "Кайҳоннавардони ташрифоварда",
        },
      },

      aboutTitle: "ДАР БОРАИ ИКБ",
      aboutSubtitle: "25 соли ҳамкории байналмилалӣ дар кайҳон",
      firstModuleYear: "1998",
      firstModuleText: "Оғози аввалин модул",
      astronautsVisited: "420+",
      astronautsText: "Кайҳоннавардони ташрифоварда",
      partnerNations: "15",
      partnerNationsText: "Кишварҳои шарик",
      researchExperiments: "3000+",
      researchExperimentsText: "Таҷрибаҳои илмӣ",

      // Timeline
      timeline: {
        title: "ХРОНОЛОГИЯИ ТАЪРИХӢ",
        1998: {
          event: "Партоби аввалин модули «Заря»",
          detail: "Оғози васлкунии ИКБ",
        },
        2000: {
          event: "Экипажи аввалини экспедитсия",
          detail: "Оғози ҳузури доимии инсон",
        },
        2008: {
          event: "Илова шудани лабораторияи «Колумбус»",
          detail: "ESA ба тадқиқотҳои доимӣ ҳамроҳ шуд",
        },
        2011: {
          event: "Миссияи ниҳоии шаттл",
          detail: "Анҷоми васлкунии Амрико",
        },
        2020: {
          event: "Барномаи Commercial Crew",
          detail: "Давраи нави интиқоли кайҳонӣ",
        },
        2023: {
          event: "25 сол дар орбита",
          detail: "Ҷашни чоряк аср",
        },
      },

      // Gallery
      gallery: {
        title: "ГАЛЕРЕЯИ ИКБ",
        subtitle: "25 соли Истгоҳи кайҳонии байналмилалӣ",
        subtitle1: "ИКБ MK D",
        subtitle2: "1998 - 2023",
        subtitle3: "ҲАМКОРИИ БАЙНАЛМИЛАЛӢ",
        categories: {
          all: "Ҳама",
          station: "Истгоҳ",
          astronauts: "Кайҳоннавардон",
          science: "Илм",
          earth: "Замин",
        },
        credit: "Муаллиф",
        footer: "Истгоҳи кайҳонии байналмилалӣ • 25 соли кашфиёт",
      },

      // Achievements
      achievementsTitle: "ДАСТОВАРДҲОИ КАЛИДӢ",
      achievementsList: [
        {
          icon: "🔬",
          title: "Тадқиқотҳои илмӣ",
          description: "Зиёда аз 3,000 таҷриба дар соҳаҳои мухталиф гузаронида шуд",
        },
        {
          icon: "🌍",
          title: "Мушоҳидаи Замин",
          description: "Назорати тағирёбии иқлим ва офатҳои табиӣ аз нуқтаи беназир",
        },
        {
          icon: "🧬",
          title: "Пешрафти тиббӣ",
          description: "Кашфиётҳо дар тадқиқоти бемориҳо ва рушди технологияҳои тиббӣ",
        },
        {
          icon: "🚀",
          title: "Инноватсияҳои технологӣ",
          description: "Таҳияи маводҳо, системаҳо ва технологияҳои нави кайҳонӣ",
        },
      ],

      // FuturePlans
      futurePlansTitle: "ОЯНДАИ ИКБ",
      futurePlansList: [
        {
          icon: "🛰️",
          title: "Амалиётҳои васеъшуда",
          description: "Амалиётҳои ИКБ то соли 2030 тасдиқ шудаанд",
        },
        {
          icon: "🌙",
          title: "Gateway-и Моҳтобӣ",
          description: "Таҷрибаи ИКБ барои сохтани истгоҳ дар мадори Моҳ истифода мешавад",
        },
        {
          icon: "🔴",
          title: "Миссияҳо ба Миррих",
          description: "Тадқиқотҳо дар ИКБ мустақиман миссияҳои ояндаи инсон ба Миррихро дастгирӣ мекунанд",
        },
        {
          icon: "🏢",
          title: "Тавсеаи тиҷоратӣ",
          description: "Нақши афзояндаи шарикони тиҷоратӣ дар амалиётҳои истгоҳ",
        },
      ],

      // InternationalPartners
      partnersTitle: "ШАРИКОНИ БАЙНАЛМИЛАЛӢ",
      partners: {
        nasa: {
          name: "NASA",
          country: "ИМА",
          role: "Идоракунии барнома ва модулҳои асосӣ",
        },
        roscosmos: {
          name: "Роскосмос",
          country: "Русия",
          role: "Модулҳои асосӣ ва интиқоли экипаж",
        },
        esa: {
          name: "ESA",
          country: "Агентии кайҳонии Аврупо",
          role: "Лабораторияи Columbus ва ATV",
        },
        jaxa: {
          name: "JAXA",
          country: "Ҷопон",
          role: "Лабораторияи Kibo ва бори HTV",
        },
        csa: {
          name: "CSA",
          country: "Канада",
          role: "Системаи хидматрасонии мобилӣ ва робототехника",
        },
      },

      // Mission & Vision
      missionVision: {
        title: "МИССИЯ ВА ДИДГОҲ",
        mission: {
          title: "Миссияи мо",
          description: "Истгоҳи кайҳонии байналмилалӣ ҳамчун лабораторияи бесобиқа барои тадқиқотҳои илмӣ ва рушди технологӣ дар шароити микрогравитатсия хидмат мекунад. Он ҳузури дарозмуддати инсонро дар кайҳон имконпазир месозад.",
        },
        vision: {
          title: "Дидгоҳи мо",
          description: "Нигоҳ доштани ҳузури доимии инсон дар кайҳон барои ҳадафҳои сулҳҷӯёна, таҳкими ҳамкориҳои байналмилалӣ ва илҳом бахшидани насли ояндаи муҳаққиқон.",
        },
      },
      planetarium: {
        title: "SYSTEM_OS v.2.6",
        subtitle: "МУҲАҚҚИҚИ КАЙҲОНИ ДУР",
        distance: "МАСОФА:",
        readFact: "ҲАҚИҚАТИҶОЛИБ:",
      },
      // TG ПЛАНЕТЫ
      mercury: { 
        name: "МЕРКУРИЙ", 
        desc: "Хурдтарин сайёра дар системаи офтобии мо ва наздиктарин ба Офтоб.", 
        mass: "3.285 × 10^23 кг", gravity: "3.7 м/с²", temp: "167°C",
        fact: "Як рӯз дар Меркурий 59 рӯзи Замин давом мекунад, аммо як сол танҳо 88 рӯз аст!"
      },
      venus: { 
        name: "ВЕНЕРА", 
        desc: "Венера ба самти муқобил чарх мезанад ва гармтарин сайёра дар системаи мо мебошад.", 
        mass: "4.867 × 10^24 кг", gravity: "8.87 м/с²", temp: "464°C",
        fact: "Атмосфераи он чунон ғафс аст, ки Офтоб аз сатҳи он танҳо ҳамчун як доғи рӯшноӣ менамояд."
      },
      earth: { 
        name: "ЗАМИН", 
        desc: "Сайёраи хонагии мо ягона маконест, ки то ҳол ба мо маълум аст, ки дар он мавҷудоти зинда ҳаёт доранд.", 
        mass: "5.972 × 10^24 кг", gravity: "9.8 м/с²", temp: "15°C",
        fact: "Замин ягона сайёраест, ки ба номи худоҳо гузошта нашудааст."
      },
      mars: { 
        name: "МИРРИХ", 
        desc: "Сайёраи Сурх — ин ҷаҳони чанголуд, сард ва биёбонӣ бо атмосфераи хеле тунук аст.", 
        mass: "6.39 × 10^23 кг", gravity: "3.71 м/с²", temp: "-65°C",
        fact: "Дар Миррих вулқони Олимп воқеъ аст, ки бузургтарин вулқон дар тамоми системаи офтобӣ мебошад."
      },
      jupiter: { 
        name: "ЮПИТЕР", 
        desc: "Юпитер аз ҳама сайёраҳои дигари системаи офтобӣ якҷоя ду маротиба вазнинтар аст.", 
        mass: "1.898 × 10^27 кг", gravity: "24.79 м/с²", temp: "-110°C",
        fact: "Доғи Сурхи Бузург — ин тӯфони азимест, ки зиёда аз 300 сол боз идома дорад."
      },
      saturn: { 
        name: "ЗУҲАЛ", 
        desc: "Зуҳал бо системаи дурахшони ҳалқаҳои яхбастаи худ дар системаи офтобӣ беназир аст.", 
        mass: "5.683 × 10^26 кг", gravity: "10.44 м/с²", temp: "-140°C",
        fact: "Зуҳал чунон сабук аст, ки агар онро дар ваннаи бузурги об гузоред, дар рӯи об шино мекунад."
      },
      uranus: { 
        name: "УРАН", 
        desc: "Уран гиганти яхин аст. Ранги кабуду сабзи худро аз гази метан дар атмосфера мегирад.", 
        mass: "8.681 × 10^25 кг", gravity: "8.69 м/с²", temp: "-195°C",
        fact: "Он дар паҳлӯи худ тақрибан дар кунҷи 90 дараҷа давр мезанад, ба монанди тӯби ғалтанда."
      },
      neptune: { 
        name: "НЕПТУН", 
        desc: "Торик, сард ва бо шамолҳои тез, Нептун охирин гиганти газии гидроген ва гелий мебошад.", 
        mass: "1.024 × 10^26 кг", gravity: "11.15 м/s²", temp: "-201°C",
        fact: "Нептун аввалин сайёрае буд, ки тавассути ҳисобҳои риёзӣ ёфт шуд, на бо телескоп."
      },
    },
  },
};



i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
