/* Roc Visioncom Кыргызстан — Скрипт калькулятора, мультиязычности и форм */

const EMAILJS_CONFIG = {
  publicKey: "L6SG4a1DJKCm-53pz",
  serviceId: "service_dki3rmx",
  applicationTemplateId: "template_qvt2c2r",
  contactTemplateId: "template_7sln4re"
};

const CONFIG = {
  fixedRate: 0.02, // 2.0% годовых
  eurKgsRate: 95,  // 1 EUR = 95 KGS
  feesRate: 0.015, // 1.5% сбор за оформление
  currencies: {
    EUR: {
      code: 'EUR',
      symbol: '€',
      min: 10000,
      max: 1000000,
      step: 1000,
      defaultVal: 30000,
      locale: 'de-DE'
    },
    KGS: {
      code: 'KGS',
      symbol: 'сом',
      min: 950000,
      max: 95000000,
      step: 50000,
      defaultVal: 2850000,
      locale: 'ru-KG'
    }
  },
  types: {
    ru: {
      personal: 'Персональное финансирование',
      business: 'Бизнес-финансирование',
      project: 'Финансирование проектов'
    },
    ky: {
      personal: 'Жеке каржылоо',
      business: 'Бизнес үчүн каржылоо',
      project: 'Долбоорлорду каржылоо'
    }
  }
};

const TRANSLATIONS = {
  ru: {
    topline: 'Финансовые решения для Кыргызстана • Надежный диалог с первого шага',
    nav_services: 'Услуги',
    nav_project: 'О проекте',
    nav_values: 'Ценности',
    nav_process: 'Процесс',
    nav_contact: 'Контакты',
    nav_simulate: 'Рассчитать сейчас',
    hero_eyebrow: 'ФИНАНСИРОВАНИЕ В КЫРГЫЗСТАНЕ',
    hero_title: 'Ваш проект заслуживает <em>реального внимания.</em>',
    hero_lead: 'Финансовые решения от 10 000 € по фиксированной ставке 2% годовых. Прозрачность, конфиденциальность и индивидуальный подход на каждом этапе.',
    hero_rate_badge: 'Фиксированная ставка: <strong>2,00% годовых</strong> • от 10 000 € / 950 000 сом',
    hero_cta: 'Рассчитать выплату',
    hero_more: 'Узнать о Roc Visioncom',
    hero_note: 'Информационный расчет без предварительных обязательств',
    hero_tag_strong: 'Ясность и честность.',
    hero_tag_small: 'Без скрытых комиссий.',
    intro_kicker: '01 / НОВЫЙ ПОДХОД',
    intro_title: 'Финансирование,<br>которое <em>подходит вам.</em>',
    intro_lead: 'Каждый бизнес и каждая жизненная цель уникальны. Мы внимательно изучаем вашу ситуацию, предлагаем выгодную ставку 2% и сопровождаем вас от первой консультации до реализации.',
    intro_link: 'Изучить наши решения',
    services_kicker: '02 / НАПРАВЛЕНИЯ',
    services_title: 'Финансирование<br>для <em>каждой цели.</em>',
    services_desc: 'От личных инициатив до масштабирования крупного бизнеса по всему Кыргызстану.',
    service_1_title: 'Персональное финансирование',
    service_1_desc: 'Для решения семейных задач, приобретения недвижимости, образования или крупных покупок со стабильной ставкой 2%.',
    service_2_title: 'Бизнес-финансирование',
    service_2_desc: 'Пополнение оборотных средств, закупка оборудования и развитие торговли для предприятий Бишкека, Оша и всех регионов.',
    service_3_title: 'Финансирование проектов',
    service_3_desc: 'Долгосрочные инвестиции в агросектор, строительство, логистику, туризм и инновации в Кыргызстане.',
    explore_solution: 'Рассчитать решение',
    rate_label: 'Ставка:',
    min_amount_label: 'От:',
    project_kicker: '03 / НАША МИССИЯ',
    project_title: 'Roc Visioncom.<br><em>Честный диалог.</em>',
    project_desc: 'Мы уверены, что получение финансирования не должно быть сложным лабиринтом. Наша задача — сделать финансовые инструменты доступными: ставка 2% в евро или национальной валюте (сом) обеспечивает абсолютное спокойствие.',
    badge_bishkek: 'Бишкек и все регионы КР',
    badge_rate: 'Фиксированная ставка 2%',
    badge_currency: 'EUR (€) и KGS (сом)',
    values_kicker: '04 / ПРИНЦИПЫ',
    values_title: 'Доверие создается<br><em>реальными делами.</em>',
    values_desc: 'Мы не обещаем невозможного. Мы предлагаем прозрачный, этичный и ответственный процесс.',
    val_1_title: 'Прозрачность',
    val_1_desc: 'Фиксированная ставка 2% годовых без скрытых процентов, мелкого шрифта и неожиданных комиссий.',
    val_2_title: 'Профессионализм',
    val_2_desc: 'Строгая конфиденциальность данных и индивидуальный разбор вашего финансового плана.',
    val_3_title: 'Мультивалютность',
    val_3_desc: 'Возможность работы в Евро (€) для международных проектов или в сомах (KGS) для локального рынка.',
    val_4_title: 'Ответственность',
    val_4_desc: 'Четкие расчеты графика платежей до подачи заявки — вы всегда знаете точную сумму выплат.',
    benefits_kicker: '05 / ПРЕИМУЩЕСТВА',
    benefits_title: 'Больше определенности,<br><em>меньше бюрократии.</em>',
    benefits_desc: 'Современный цифровой сервис, адаптированный для заявителей из Кыргызстана.',
    ben_1_title: 'Онлайн-процесс',
    ben_1_desc: 'Начните с простого калькулятора в любое удобное время из любой точки Кыргызской Республики.',
    ben_2_title: 'Прямая связь',
    ben_2_desc: 'Личные консультации через WhatsApp, телефон или электронную почту без очередей.',
    ben_3_title: 'Фиксированная ставка 2%',
    ben_3_desc: 'Стабильная процентная ставка на весь срок финансирования, защищающая от колебаний рынка.',
    process_kicker: '06 / ШАГИ',
    process_title: 'Простой путь,<br><em>шаг за шагом.</em>',
    process_desc: 'От первичного расчета до детального обсуждения с вашим личным консультантом.',
    step_1_title: 'Расчет параметров',
    step_1_desc: 'Выберите валюту (EUR или KGS), сумму от 10 000 € и срок выплаты в интерактивном калькуляторе.',
    step_2_title: 'Подача заявки',
    step_2_desc: 'Заполните базовую контактную форму и кратко опишите цель финансирования.',
    step_3_title: 'Изучение досье',
    step_3_desc: 'Специалист свяжется с вами для уточнения деталей и подтверждения графика.',
    step_4_title: 'Реализация проекта',
    step_4_desc: 'Заключение договора на согласованных прозрачных условиях со ставкой 2%.',
    process_btn: 'Перейти к калькулятору',
    quote_text: '«Лучшее финансовое решение начинается с прозрачных условий и доверия между партнерами.»',
    contact_kicker: '07 / СВЯЗЬ',
    contact_title: 'Начнем с<br><em>открытого разговора.</em>',
    contact_desc: 'Есть вопрос или проект для обсуждения? Свяжитесь с нами через официальные каналы Roc Visioncom.',
    contact_btn: 'Написать в Roc Visioncom',
    contact_email_sub: 'Официальный адрес электронной почты',
    contact_phone_sub: 'Многоканальная линия связи',
    contact_call: 'Позвонить',
    contact_wa: 'WhatsApp',
    contact_location: 'Локация',
    contact_loc_text: 'Кыргызстан • Бишкек',
    contact_loc_sub: 'Консультации онлайн и по записи',
    footer_text: 'Финансовые решения для воплощения ваших проектов в Кыргызстане.',
    footer_rights: '© 2026 Roc Visioncom Кыргызстан. Все права защищены.',
    footer_privacy: 'Политика конфиденциальности',
    footer_terms: 'Условия и положения',
    footer_contact: 'Контакты',
    calc_title: 'Рассчитайте выплату<br><em>за несколько секунд.</em>',
    calc_subtitle: 'Выберите валюту, сумму (от 10 000 € / 950 000 сом), срок и направление. Ставка зафиксирована на уровне 2% годовых.',
    curr_select_label: 'Валюта расчета:',
    amount_label: 'Запрашиваемая сумма',
    min_amount_hint: 'Минимальная сумма: 10 000 € (или 950 000 сом).',
    months_label: 'Срок финансирования',
    calc_btn: 'Перейти к оформлению заявки',
    your_quote: 'Ваш предварительный расчет',
    fixed_rate_note: 'Фиксированная ставка 2,00% годовых',
    monthly_payment_label: 'Ежемесячный платеж',
    total_cost_label: 'Общая сумма выплат',
    total_interest_label: 'Начисленные проценты (2%)',
    application_fee_label: 'Сбор за оформление (1.5%)',
    currency_label: 'Валюта',
    amort_month: 'Месяц',
    amort_payment: 'Платеж',
    amort_principal: 'Основной долг',
    amort_interest: 'Проценты',
    amort_balance: 'Остаток',
    equiv_approx: 'Эквивалент в другой валюте:',
    nav_reviews: 'Отзывы',
    nav_faq: 'Вопросы',
    stat_1: 'Фиксированная ставка годовых',
    stat_2: 'Минимальная сумма (950 000 сом)',
    stat_3: 'Месяцев гибкого срока выплат',
    stat_4: 'Две валюты на ваш выбор',
    stat_5: 'Прием заявок онлайн',
    reviews_kicker: '05 / ДОВЕРИЕ И РЕЗУЛЬТАТЫ',
    reviews_title: 'Истории финансирования<br><em>в Кыргызстане.</em>',
    reviews_badge_sub: 'На основе более 180 проектов',
    faq_kicker: '07 / ОТВЕТЫ НА ВОПРОСЫ',
    faq_title: 'Часто задаваемые<br><em>вопросы.</em>',
    faq_desc: 'Все ключевые аспекты финансирования в Кыргызстане: ставки, валюта, требования и процесс одобрения.',
    faq_cta: 'Сделать расчет',
    faq_q1: 'Какова точная процентная ставка и меняется ли она?',
    faq_a1: 'Процентная ставка зафиксирована на уровне <strong>2,00% годовых</strong>. Она прописывается в договоре и остается неизменной на протяжении всего периода выплат независимо от инфляции или колебаний валютных рынков.',
    faq_q2: 'В какой валюте я могу получить финансирование?',
    faq_a2: 'Вы можете выбрать расчет и получение средств в <strong>Евро (€ / EUR)</strong> (удобно для импорта, техники и международных поставок) либо в <strong>Кыргызских сомах (сом / KGS)</strong> для внутригосударственных расчетов.',
    faq_q3: 'Каковы минимальная и максимальная суммы?',
    faq_a3: 'Минимальная сумма составляет <strong>10 000 €</strong> (или эквивалент 950 000 сом). Максимальная сумма в онлайн-калькуляторе составляет 1 000 000 € (95 000 000 сом). Сроки финансирования варьируются от 12 до 120 месяцев.',
    faq_q4: 'Кто может подать заявку из Кыргызстана?',
    faq_a4: 'Заявки принимаются от совершеннолетних граждан Кыргызской Республики, индивидуальных предпринимателей и юридических лиц, зарегистрированных в Бишкеке, Оше и любых других регионах страны.',
    faq_q5: 'Возможно ли досрочное погашение без штрафов?',
    faq_a5: 'Да, досрочное погашение разрешено в любой момент без скрытых штрафов, пени или дополнительных удержаний. Проценты пересчитываются строго за фактический срок пользования средствами.',
    quick_contact_title: 'Быстрое сообщение',
    quick_name: 'Ваше имя / Атыңыз *',
    quick_phone: 'Телефон / WhatsApp *',
    quick_message: 'Сообщение / Кабар *',
    quick_submit: 'Отправить сообщение',
    footer_bio: 'Прозрачные финансовые решения по фиксированной ставке 2% годовых в евро (€) и национальной валюте (сом) для частных лиц, предпринимателей и предприятий Кыргызской Республики.',
    footer_secure_badge: '256-bit SSL шифрование • Защита данных',
    footer_programs_title: 'Финансирование',
    footer_prog_1: 'Персональное (2%)',
    footer_prog_2: 'Бизнес и предприятия (2%)',
    footer_prog_3: 'Инвестиции в проекты (2%)',
    footer_prog_4: 'Калькулятор платежей',
    footer_prog_5: 'Оформить заявку онлайн',
    footer_nav_title: 'Информация',
    footer_contact_title: 'Контакты в Кыргызстане'
  },
  ky: {
    topline: 'Кыргызстан үчүн каржылык чечимдер • Биринчи кадамдан баштап ачык диалог',
    nav_services: 'Кызматтар',
    nav_project: 'Долбоор тууралуу',
    nav_values: 'Баалуулуктар',
    nav_process: 'Биздин процесс',
    nav_contact: 'Байланыш',
    nav_simulate: 'Эсептөө',
    hero_eyebrow: 'КЫРГЫЗСТАНДА КАРЖЫЛОО',
    hero_title: 'Сиздин долбооруңуз <em>чыныгы колдоого татыктуу.</em>',
    hero_lead: '10 000 € баштап жылдык 2% туруктуу үстөк менен каржылоо чечимдери. Ар бир этапта ачык-айкындык, купуялуулук жана жекече мамиле.',
    hero_rate_badge: 'Туруктуу үстөк: <strong>жылдык 2,00%</strong> • 10 000 € / 950 000 сомдон баштап',
    hero_cta: 'Төлөмдү эсептөө',
    hero_more: 'Roc Visioncom жөнүндө билүү',
    hero_note: 'Алдын ала милдеттенмесиз маалыматтык эсептөө',
    hero_tag_strong: 'Ачык жана так.',
    hero_tag_small: 'Жашыруун төлөмдөрсүз.',
    intro_kicker: '01 / ЖАҢЫ ЫКМА',
    intro_title: 'Сизге ылайыкташкан<br><em>каржылоо.</em>',
    intro_lead: 'Ар бир бизнес жана ар бир максат кайталангыс. Биз сиздин муктаждыгыңызды терең угуп, жылдык 2% ыңгайлуу үстөк сунуштайбыз жана башынан аягына чейин коштойбуз.',
    intro_link: 'Биздин чечимдер менен таанышуу',
    services_kicker: '02 / БАГЫТТАР',
    services_title: 'Ар бир максат үчүн<br><em>каржылоо.</em>',
    services_desc: 'Жеке пландардан баштап Кыргызстан боюнча ири бизнести кеңейтүүгө чейин.',
    service_1_title: 'Жеке каржылоо',
    service_1_desc: 'Үй-бүлөлүк максаттар, кыймылсыз мүлк сатып алуу, билим берүү же ири чыгымдар үчүн 2% туруктуу үстөк менен.',
    service_2_title: 'Бизнес үчүн каржылоо',
    service_2_desc: 'Бишкек, Ош жана бардык аймактардагы ишканалар үчүн жүгүртүү каражаттарын толуктоо жана жабдууларды сатып алуу.',
    service_3_title: 'Долбоорлорду каржылоо',
    service_3_desc: 'Кыргызстандагы айыл чарба, курулуш, логистика, туризм жана инновациялык долбоорлорго узак мөөнөттүү инвестициялар.',
    explore_solution: 'Чечимди эсептөө',
    rate_label: 'Үстөк:',
    min_amount_label: 'Минималдуу:',
    project_kicker: '03 / БИЗДИН МИССИЯ',
    project_title: 'Roc Visioncom.<br><em>Ачык сүйлөшүү.</em>',
    project_desc: 'Биз каржылоого жетүү татаал лабиринт болбошу керек деп ишенебиз. Биздин максат — каржы куралдарын жөнөкөй жана жеткиликтүү кылуу: евро (€) же сом (KGS) менен жылдык 2% үстөк толук тынчтыкты камсыздайт.',
    badge_bishkek: 'Бишкек жана КР бардык аймактары',
    badge_rate: '2% туруктуу үстөк',
    badge_currency: 'EUR (€) жана KGS (сом)',
    values_kicker: '04 / БААЛУУЛУКТАР',
    values_title: 'Ишеним чыныгы<br><em>иштер менен курулат.</em>',
    values_desc: 'Биз куру убадаларды бербейбиз. Биз түшүнүктүү, адептүү жана жоопкерчиликтүү процессти сунуштайбыз.',
    val_1_title: 'Ачык-айкындык',
    val_1_desc: 'Жашыруун пайыздарсыз жана күтүлбөгөн кошумча комиссияларсыз жылдык 2% туруктуу үстөк.',
    val_2_title: 'Кесипкөйлүк',
    val_2_desc: 'Сиздин маалыматтарыңыздын толук купуялуулугу жана долбооруңузга жекече сереп салуу.',
    val_3_title: 'Көп валюталуулук',
    val_3_desc: 'Эл аралык деңгээл үчүн Евро (€) же жергиликтүү рынок үчүн сом (KGS) менен иштөө мүмкүнчүлүгү.',
    val_4_title: 'Жоопкерчилик',
    val_4_desc: 'Өтүнмө берүүдөн мурун төлөм графигин так билүү — сиз төлөмдөрдүн өлчөмүн ар дайым так көрөсүз.',
    benefits_kicker: '05 / АРТЫКЧЫЛЫКТАР',
    benefits_title: 'Көбүрөөк тактык,<br><em>аз бюрократия.</em>',
    benefits_desc: 'Кыргызстандагы кардарларга ылайыкташтырылган заманбап санариптик кызмат.',
    ben_1_title: 'Онлайн процесс',
    ben_1_desc: 'Кыргыз Республикасынын каалаган жеринен сизге ыңгайлуу убакта онлайн калькулятордон баштаңыз.',
    ben_2_title: 'Түз байланыш',
    ben_2_desc: 'Кезексиз WhatsApp, телефон же электрондук почта аркылуу жеке кеңешчи менен байланышуу.',
    ben_3_title: '2% туруктуу үстөк',
    ben_3_desc: 'Каржылоонун бүткүл мөөнөтүндө өзгөрбөгөн туруктуу пайыздык чен.',
    process_kicker: '06 / КАДАМДАР',
    process_title: 'Жөнөкөй жол,<br><em>кадам сайын.</em>',
    process_desc: 'Алгачкы эсептөөдөн баштап жеке кеңешчиңиз менен толук талкуулоого чейин.',
    step_1_title: 'Параметрлерди эсептөө',
    step_1_desc: 'Интерактивдүү калькулятордо валютаны (EUR же KGS), сумманы (10 000 € баштап) жана мөөнөттү тандаңыз.',
    step_2_title: 'Өтүнмө жөнөтүү',
    step_2_desc: 'Негизги байланыш формасын толтуруңуз жана максатыңызды кыскача баяндап бериңиз.',
    step_3_title: 'Ишти карап чыгуу',
    step_3_desc: 'Адис чоо-жайын тактоо жана төлөм графигин макулдашуу үчүн сиз менен байланышат.',
    step_4_title: 'Долбоорду ишке ашыруу',
    step_4_desc: '2% үстөк менен макулдашылган ачык шарттарда келишим түзүү.',
    process_btn: 'Калькуляторго өтүү',
    quote_text: '«Эң туура каржылык чечим өнөктөштөр ортосундагы ачык шарттардан жана ишенимден башталат.»',
    contact_kicker: '07 / БАЙЛАНЫШ',
    contact_title: 'Ачык сүйлөшүүдөн<br><em>баштайлы.</em>',
    contact_desc: 'Сурооңуз же долбооруңуз барбы? Roc Visioncom расмий каналдары аркылуу бизге жазыңыз.',
    contact_btn: 'Roc Visioncom\'го жазуу',
    contact_email_sub: 'Расмий электрондук почта',
    contact_phone_sub: 'Көп каналдуу байланыш номери',
    contact_call: 'Чалуу',
    contact_wa: 'WhatsApp',
    contact_location: 'Дареги',
    contact_loc_text: 'Кыргызстан • Бишкек',
    contact_loc_sub: 'Онлайн жана алдын ала жазылуу менен',
    footer_text: 'Кыргызстандагы долбоорлоруңузду ишке ашыруу үчүн каржылык чечимдер.',
    footer_rights: '© 2026 Roc Visioncom Кыргызстан. Бардык укуктар корголгон.',
    footer_privacy: 'Купуялык саясаты',
    footer_terms: 'Жалпы шарттар',
    footer_contact: 'Байланыш',
    calc_title: 'Төлөмүңүздү бир нече<br><em>секундада эсептеңиз.</em>',
    calc_subtitle: 'Валютаны, сумманы (10 000 € / 950 000 сомдон баштап), мөөнөттү жана багытты тандаңыз. Үстөк жылдык 2% деңгээлинде бекитилген.',
    curr_select_label: 'Эсептөө валютасы:',
    amount_label: 'Суралуучу сумма',
    min_amount_hint: 'Минималдуу сумма: 10 000 € (же 950 000 сом).',
    months_label: 'Каржылоо мөөнөтү',
    calc_btn: 'Өтүнмөнү толтурууга өтүү',
    your_quote: 'Сиздин алдын ала эсебиңиз',
    fixed_rate_note: 'Жылдык 2,00% туруктуу үстөк',
    monthly_payment_label: 'Ай сайынкы төлөм',
    total_cost_label: 'Жалпы төлөнүүчү сумма',
    total_interest_label: 'Эсептелген пайыздар (2%)',
    application_fee_label: 'Тариздөө акысы (1.5%)',
    currency_label: 'Валюта',
    amort_month: 'Ай',
    amort_payment: 'Төлөм',
    amort_principal: 'Негизги карыз',
    amort_interest: 'Пайыздар',
    amort_balance: 'Калдык',
    equiv_approx: 'Башка валютадагы эквиваленти:',
    nav_reviews: 'Пикирлер',
    nav_faq: 'Суроолор',
    stat_1: 'Жылдык туруктуу үстөк',
    stat_2: 'Минималдуу сумма (950 000 сом)',
    stat_3: 'Ай ийкемдүү төлөө мөөнөтү',
    stat_4: 'Сиз тандаган эки валюта',
    stat_5: 'Өтүнмөлөрдү онлайн кабыл алуу',
    reviews_kicker: '05 / ИШЕНИМ ЖАНА НАТЫЙЖА',
    reviews_title: 'Кыргызстандагы каржылоо<br><em>тарыхтары.</em>',
    reviews_badge_sub: '180ден ашык долбоордун негизинде',
    faq_kicker: '07 / СУРОО-ЖООП',
    faq_title: 'Көп берилүүчү<br><em>суроолор.</em>',
    faq_desc: 'Кыргызстандагы каржылоонун бардык негизги шарттары: чендер, валюта, талаптар жана бекитүү процесси.',
    faq_cta: 'Эсептөө жүргүзүү',
    faq_q1: 'Так пайыздык чен канча жана ал өзгөрөбү?',
    faq_a1: 'Пайыздык чен <strong>жылдык 2,00%</strong> деңгээлинде бекитилген. Ал келишимде көрсөтүлөт жана инфляцияга же валюталык термелүүлөргө карабастан өзгөрүүсүз калат.',
    faq_q2: 'Каржылоону кайсы валютада алсам болот?',
    faq_a2: 'Сиз каражаттарды <strong>Евро (€ / EUR)</strong> же ички эсептешүүлөр үчүн <strong>Кыргыз сому (сом / KGS)</strong> менен алууну тандай аласыз.',
    faq_q3: 'Минималдуу жана максималдуу суммалар канча?',
    faq_a3: 'Минималдуу сумма <strong>10 000 €</strong> (же 950 000 сом). Онлайн-калькулятордогу максималдуу сумма 1 000 000 € (95 000 000 сом). Төлөө мөөнөтү 12ден 120 айга чейин.',
    faq_q4: 'Кыргызстандан кимдер өтүнмө бере алат?',
    faq_a4: 'Өтүнмөлөр Кыргыз Республикасынын жашы жеткен жарандарынан, жеке ишкерлерден жана компаниялардан кабыл алынат.',
    faq_q5: 'Айып пулсуз мөөнөтүнөн мурда төлөөгө болобу?',
    faq_a5: 'Ооба, мөөнөтүнөн мурда толук же жарым-жартылай төлөөгө эч кандай кошумча айып пулсуз уруксат берилет.',
    quick_contact_title: 'Тез билдирүү',
    quick_name: 'Сиздин атыңыз *',
    quick_phone: 'Телефон / WhatsApp *',
    quick_message: 'Кабар / Сурооңуз *',
    quick_submit: 'Билдирүүнү жөнөтүү',
    footer_bio: 'Кыргыз Республикасынын жарандары, жеке ишкерлери жана ишканалары үчүн жылдык 2% туруктуу үстөк менен евро жана сомдогу ачык каржы чечимдери.',
    footer_secure_badge: '256-bit SSL шифрлөө • Маалыматты коргоо',
    footer_programs_title: 'Каржылоо',
    footer_prog_1: 'Жеке каржылоо (2%)',
    footer_prog_2: 'Бизнес жана ишканалар (2%)',
    footer_prog_3: 'Долбоорлорго инвестиция (2%)',
    footer_prog_4: 'Төлөмдөрдү эсептөө',
    footer_prog_5: 'Онлайн өтүнмө берүү',
    footer_nav_title: 'Маалымат',
    footer_contact_title: 'Кыргызстандагы байланыштар'
  }
};

let currentLang = localStorage.getItem('roc_kg_lang') || 'ru';
if (!['ru', 'ky'].includes(currentLang)) currentLang = 'ru';

let currentCurrency = localStorage.getItem('roc_kg_currency') || 'EUR';
if (!['EUR', 'KGS'].includes(currentCurrency)) currentCurrency = 'EUR';

const qs = s => document.querySelector(s);
const qsa = s => document.querySelectorAll(s);

function setLanguage(lang) {
  if (!['ru', 'ky'].includes(lang)) return;
  currentLang = lang;
  localStorage.setItem('roc_kg_lang', lang);

  document.documentElement.lang = lang === 'ky' ? 'ky-KG' : 'ru-KG';

  // Update language toggle buttons
  qsa('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Apply translations
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  qsa('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // Re-trigger calculator update if present
  if (qs('#calculatorForm')) {
    updateCalculator();
  }
}

function formatMoney(amount, currencyCode) {
  const code = currencyCode || currentCurrency;
  const cfg = CONFIG.currencies[code] || CONFIG.currencies.EUR;
  const n = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.code,
    maximumFractionDigits: 0
  }).format(n);
}

function calculateMonthlyPayment(principal, months, rate) {
  const r = rate / 12;
  if (!principal || !months) return 0;
  return r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
}

function getSimulation() {
  try {
    return JSON.parse(localStorage.getItem('rocvisionSimulationKg') || 'null');
  } catch {
    return null;
  }
}

function saveSimulation(data) {
  localStorage.setItem('rocvisionSimulationKg', JSON.stringify({ ...data, createdAt: Date.now() }));
}

function setupMenu() {
  const b = qs('.menu-toggle');
  const n = qs('.main-nav');
  if (!b || !n) return;
  b.addEventListener('click', () => {
    const open = n.classList.toggle('open');
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? '✕' : '☰';
  });
  n.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      n.classList.remove('open');
      b.textContent = '☰';
      b.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupLanguageSwitcher() {
  qsa('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });
  setLanguage(currentLang);
}

function setCurrency(curr) {
  if (!['EUR', 'KGS'].includes(curr)) return;
  currentCurrency = curr;
  localStorage.setItem('roc_kg_currency', curr);

  qsa('.currency-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.curr === curr);
  });

  const currCfg = CONFIG.currencies[curr];
  const input = qs('#amount');
  const prefix = qs('#currPrefix');
  const hint = qs('#amountRangeHint');

  if (prefix) prefix.textContent = currCfg.symbol;
  if (input) {
    input.min = currCfg.min;
    input.max = currCfg.max;
    input.step = currCfg.step;
    // Adapt value proportionally
    if (curr === 'KGS' && Number(input.value) < 950000) {
      input.value = Math.max(currCfg.min, Number(input.value) * CONFIG.eurKgsRate);
    } else if (curr === 'EUR' && Number(input.value) >= 950000) {
      input.value = Math.max(currCfg.min, Math.round(Number(input.value) / CONFIG.eurKgsRate));
    }
  }

  if (hint) {
    hint.textContent = curr === 'EUR'
      ? (currentLang === 'ky' ? '10 000 € дан 1 000 000 € чейин' : 'От 10 000 € до 1 000 000 €')
      : (currentLang === 'ky' ? '950 000 сомдон 95 000 000 сомго чейин' : 'От 950 000 сом до 95 000 000 сом');
  }

  updateCalculator();
}

function updateCalculator() {
  const amountInput = qs('#amount');
  if (!amountInput) return;

  const currCfg = CONFIG.currencies[currentCurrency];
  const amount = Number(amountInput.value || 0);
  const months = Number(qs('#months')?.value || 36);
  const type = qs('#financingType')?.value || 'personal';

  const rate = CONFIG.fixedRate; // 2.0%
  const payment = calculateMonthlyPayment(amount, months, rate);
  const total = payment * months;
  const interest = Math.max(0, total - amount);
  const fees = amount * CONFIG.feesRate;

  // Secondary currency equivalent
  const otherCode = currentCurrency === 'EUR' ? 'KGS' : 'EUR';
  const otherAmount = currentCurrency === 'EUR'
    ? amount * CONFIG.eurKgsRate
    : amount / CONFIG.eurKgsRate;
  const otherPayment = currentCurrency === 'EUR'
    ? payment * CONFIG.eurKgsRate
    : payment / CONFIG.eurKgsRate;

  const set = (id, val) => {
    const el = qs(id);
    if (el) el.textContent = val;
  };

  set('#monthlyPayment', formatMoney(payment, currentCurrency));
  set('#totalCost', formatMoney(total, currentCurrency));
  set('#totalInterest', formatMoney(interest, currentCurrency));
  set('#applicationFee', formatMoney(fees, currentCurrency));
  set('#currencyDisplay', `${currCfg.code} (${currCfg.symbol})`);
  set('#rateLabel', currentLang === 'ky' ? 'Жылдык 2,00% туруктуу үстөк' : 'Фиксированная ставка 2,00% годовых');

  const secondaryEl = qs('#secondaryEquivalent');
  if (secondaryEl) {
    const label = currentLang === 'ky' ? 'Башка валютада болжолдуу:' : 'Эквивалент в другой валюте:';
    secondaryEl.textContent = `${label} ≈ ${formatMoney(otherPayment, otherCode)} / ай`;
  }

  // Amortization Table (first 60 months)
  const tbody = qs('#amortizationBody');
  if (tbody && amount > 0 && months > 0) {
    let balance = amount;
    let html = '';
    const limit = Math.min(months, 60);
    for (let i = 1; i <= limit; i++) {
      const interestPart = (balance * rate) / 12;
      const principalPart = Math.min(balance, payment - interestPart);
      balance = Math.max(0, balance - principalPart);
      html += `<tr>
        <td>${i}</td>
        <td>${formatMoney(payment, currentCurrency)}</td>
        <td>${formatMoney(principalPart, currentCurrency)}</td>
        <td>${formatMoney(interestPart, currentCurrency)}</td>
        <td>${formatMoney(balance, currentCurrency)}</td>
      </tr>`;
    }
    if (months > 60) {
      const moreMsg = currentLang === 'ky' ? 'Алгачкы 60 ай көрсөтүлдү.' : 'Показаны первые 60 месяцев.';
      html += `<tr><td colspan="5" style="text-align:center;color:#a9c4bc;">${moreMsg}</td></tr>`;
    }
    tbody.innerHTML = html;
  }
}

function setupCalculator() {
  const form = qs('#calculatorForm');
  if (!form) return;

  const urlType = new URLSearchParams(location.search).get('type');
  if (urlType && ['personal', 'business', 'project'].includes(urlType)) {
    qs('#financingType').value = urlType;
  }

  qsa('.currency-btn').forEach(btn => {
    btn.addEventListener('click', () => setCurrency(btn.dataset.curr));
  });

  setCurrency(currentCurrency);

  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', updateCalculator);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const currCfg = CONFIG.currencies[currentCurrency];
    const amount = Number(qs('#amount').value);
    const months = Number(qs('#months').value);
    const type = qs('#financingType').value;

    const errorEl = qs('#calcError');
    if (amount < currCfg.min || amount > currCfg.max || months < 12 || months > 120) {
      if (errorEl) errorEl.hidden = false;
      return;
    }
    if (errorEl) errorEl.hidden = true;

    const payment = calculateMonthlyPayment(amount, months, CONFIG.fixedRate);
    saveSimulation({
      currency: currentCurrency,
      amount,
      months,
      type,
      rate: CONFIG.fixedRate,
      payment,
      total: payment * months,
      interest: payment * months - amount,
      fees: amount * CONFIG.feesRate
    });

    location.href = 'formulaire.html';
  });
}

function hydrateApplication() {
  const form = qs('#applicationForm');
  if (!form) return;
  const sim = getSimulation();
  if (!sim) {
    const missing = qs('#missingSimulation');
    if (missing) missing.hidden = false;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    return;
  }

  const typeName = (CONFIG.types[currentLang] && CONFIG.types[currentLang][sim.type]) || sim.type;
  const formattedAmount = formatMoney(sim.amount, sim.currency);
  const formattedPayment = formatMoney(sim.payment, sim.currency);
  const formattedFees = formatMoney(sim.fees, sim.currency);

  const labels = {
    amount: formattedAmount,
    months: `${sim.months} ${currentLang === 'ky' ? 'ай' : 'мес.'}`,
    type: typeName,
    rate: '2,00% годовых / жылдык',
    payment: formattedPayment,
    fees: formattedFees
  };

  Object.entries(labels).forEach(([key, value]) => {
    const el = qs(`[data-sim="${key}"]`);
    if (el) el.textContent = value;
  });

  const hiddenMap = {
    sim_currency: sim.currency,
    sim_amount: formattedAmount,
    sim_months: `${sim.months} мес.`,
    sim_type: typeName,
    sim_rate: '2.00%',
    sim_payment: formattedPayment,
    sim_fees: formattedFees
  };

  Object.entries(hiddenMap).forEach(([k, v]) => {
    const el = qs('#' + k);
    if (el) el.value = v;
  });

  // Income prefix
  const incomePrefix = qs('#incomeCurrencyPrefix');
  if (incomePrefix) incomePrefix.textContent = sim.currency === 'EUR' ? '€' : 'сом';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const statusBox = qs('#applicationStatus');
    const showState = state => {
      if (!statusBox) return;
      statusBox.querySelectorAll('[data-state]').forEach(el => {
        el.hidden = el.dataset.state !== state;
      });
    };
    showState('sending');

    const data = Object.fromEntries(new FormData(form).entries());

    data.country = 'Kyrgyzstan / Кыргызстан';
    data.region = data.oblast || '';
    data.city = data.oblast || '';
    data.profession = data.occupation || '';
    data.employer = data.occupation || '';
    data.project_type = data.sim_type || data.purpose || '';
    data.monthly_income = data.income ? formatMoney(Number(data.income), sim.currency) : '';
    data.monthly_expenses = '—';
    data.financing_type = data.sim_type || '';
    data.requested_amount = data.sim_amount || formattedAmount;
    data.duration_months = data.sim_months || `${sim.months} мес.`;
    data.annual_rate = '2.00%';
    data.estimated_payment = data.sim_payment || formattedPayment;
    data.estimated_total = formatMoney(sim.total || 0, sim.currency);
    data.application_fee = data.sim_fees || formattedFees;
    data.privacy_accepted = data.privacy ? 'yes' : 'no';
    data.terms_accepted = data.terms ? 'yes' : 'no';
    data.terms_version = '2026-11-27-KG';
    data.submitted_at = new Date().toLocaleString('ru-RU');
    data.reply_to = data.email || '';

    try {
      if (window.emailjs && !EMAILJS_CONFIG.publicKey.startsWith('YOUR_')) {
        await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.applicationTemplateId, data);
      }
      localStorage.setItem('rocvisionApplicationKg', JSON.stringify({
        ...data,
        simulation: sim,
        submittedAt: new Date().toISOString()
      }));
      showState('success');
      setTimeout(() => {
        location.href = 'confirmation.html';
      }, 900);
    } catch (error) {
      console.error('EmailJS send error:', error);
      showState('error');
    }
  });
}

function hydrateConfirmation() {
  const box = qs('#confirmationSummary');
  if (!box) return;
  const sim = getSimulation();
  const app = (() => {
    try {
      return JSON.parse(localStorage.getItem('rocvisionApplicationKg') || 'null');
    } catch {
      return null;
    }
  })();

  if (!sim) {
    box.innerHTML = currentLang === 'ky'
      ? '<p>Акыркы эсептөө табылган жок. Калькулятордон жаңы эсептөө баштасаңыз болот.</p>'
      : '<p>Недавний расчет не найден. Вы можете начать заново с калькулятора.</p>';
    return;
  }

  const typeName = (CONFIG.types[currentLang] && CONFIG.types[currentLang][sim.type]) || sim.type;
  const nameLabel = currentLang === 'ky'
    ? `Ыраазычылык билдиребиз, ${app?.first_name || ''}! Сиздин өтүнмөңүз ийгиликтүү кабыл алынды. Roc Visioncom адиси жакынкы убакта сиз менен байланышат.`
    : `Спасибо, ${app?.first_name || ''}! Ваша заявка успешно передана. Консультант Roc Visioncom свяжется с вами в ближайшее время.`;

  box.innerHTML = `
    <div>
      <span>${currentLang === 'ky' ? 'Каржылоо түрү' : 'Направление финансирования'}</span>
      <strong>${typeName}</strong>
    </div>
    <div>
      <span>${currentLang === 'ky' ? 'Суралуучу сумма' : 'Запрашиваемая сумма'}</span>
      <strong>${formatMoney(sim.amount, sim.currency)}</strong>
    </div>
    <div>
      <span>${currentLang === 'ky' ? 'Пайыздык чен' : 'Процентная ставка'}</span>
      <strong>2,00%</strong>
    </div>
    <div>
      <span>${currentLang === 'ky' ? 'Ай сайынкы төлөм' : 'Ежемесячный платеж'}</span>
      <strong>${formatMoney(sim.payment, sim.currency)}</strong>
    </div>
    ${
      app?.first_name
        ? `<p style="margin-top:18px;color:var(--gold);font-weight:600;font-size:15px;line-height:1.5;">${nameLabel}</p>`
        : ''
    }
  `;
}

function setupFaqAccordion() {
  qsa('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('active');
      qsa('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });
}

function setupContactForm() {
  const form = qs('#contact-form');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const statusBox = qs('#contact-status');
    const showState = state => {
      if (!statusBox) return;
      statusBox.querySelectorAll('[data-state]').forEach(el => {
        el.hidden = el.dataset.state !== state;
      });
    };
    showState('sending');

    const data = Object.fromEntries(new FormData(form).entries());
    data.country = 'Kyrgyzstan / Кыргызстан';
    data.submitted_at = new Date().toLocaleString('ru-RU');
    data.reply_to = data.contact_email || '';

    try {
      if (window.emailjs && !EMAILJS_CONFIG.publicKey.startsWith('YOUR_')) {
        await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.contactTemplateId, data);
      }
      showState('success');
      form.reset();
    } catch (err) {
      console.error('Contact EmailJS error:', err);
      showState('error');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.emailjs && !EMAILJS_CONFIG.publicKey.startsWith('YOUR_')) {
    emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  }
  setupMenu();
  setupLanguageSwitcher();
  setupCalculator();
  hydrateApplication();
  hydrateConfirmation();
  setupFaqAccordion();
  setupContactForm();
});

