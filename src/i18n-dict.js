// UI translations. Key = the English text as written in t("…"); a missing key falls back to English.
// Placeholders like {n} are filled by t(). Content (posts, bios, projects) is not translated here.
// `npm run check` fails if any t("…") in src/ lacks a ru or ja entry.

export const LANGS = { en: "English", ru: "Русский", ja: "日本語" };
export const LOCALES = { en: "en-GB", ru: "ru-RU", ja: "ja-JP" };

export const DICT = {
  ru: {
    // Layout
    Home: "Главная",
    Blog: "Блог",
    Projects: "Проекты",
    Team: "Команда",
    About: "О нас",
    "Toggle navigation": "Меню",
    "Toggle theme": "Сменить тему",
    "Switch to light theme": "Включить светлую тему",
    "Switch to dark theme": "Включить тёмную тему",
    "Independent engineering. Open foundations. Creative freedom.":
      "Независимая инженерия. Открытые основы. Свобода творчества.",
    Lab: "Лаборатория",
    Code: "Код",
    Language: "Язык",
    // Home
    "Systems · Simulation · Creativity": "Системы · Симуляция · Творчество",
    "Engineered for": "Создано для",
    "imagination.": "воображения.",
    "Building the technology behind the next generation of virtual worlds.":
      "Создаём технологии для нового поколения виртуальных миров.",
    "Read the blog": "Читать блог",
    "About us": "О нас",
    "The engine and the product, together.": "Движок и продукт — вместе.",
    "The engine makes complex worlds possible, the editor makes them buildable, and Creative is where people build them together. Real players show us what to fix next.":
      "Движок делает сложные миры возможными, редактор позволяет их строить, а в Creative люди строят их вместе. Реальные игроки показывают, что исправлять дальше.",
    "About the lab": "О лаборатории",
    "From the blog": "Из блога",
    "All posts →": "Все статьи →",
    // About
    "Pfau Labs is an independent engineering lab building technology for virtual worlds: game engines, developer tools and live game platforms.":
      "Pfau Labs — независимая инженерная лаборатория, создающая технологии для виртуальных миров: игровые движки, инструменты разработки и действующие игровые платформы.",
    "An independent engineering lab building technology for":
      "Независимая инженерная лаборатория, создающая технологии для",
    "virtual worlds.":
      "виртуальных миров.",
    "Pfau Labs brings together developers who explore what modern technology can do, build their own tools and use them in real products.":
      "Pfau Labs объединяет разработчиков, которые исследуют возможности современных технологий, создают собственные инструменты и применяют их в реальных продуктах.",
    "The lab grew out of the PfauMC Minecraft server and its community. As the project grew, it kept raising new engineering problems: performance, game system architecture, scaling and tools for developers.":
      "Лаборатория выросла из Minecraft-сервера PfauMC и его сообщества. По мере развития проекта перед нами возникали новые инженерные задачи, связанные с производительностью, архитектурой игровых систем, масштабированием и созданием инструментов для разработчиков.",
    "Today these problems have become research and development directions of their own.":
      "Сегодня эти задачи объединены в самостоятельные направления исследований и разработки.",
    "Explore projects":
      "Смотреть проекты",
    "Meet the team":
      "Познакомиться с командой",
    "Lab in numbers":
      "Лаборатория в цифрах",
    "Team members":
      "Участники команды",
    "GitHub stars":
      "Звёзды на GitHub",
    Languages:
      "Языки",
    "What we work on":
      "Направления деятельности",
    Technologies:
      "Технологии",
    "Game engines and simulation":
      "Игровые движки и симуляции",
    "We study the architecture of high-performance game systems, ways to model virtual worlds and to process large amounts of data efficiently.":
      "Мы исследуем архитектуру высокопроизводительных игровых систем, способы моделирования виртуальных миров и эффективной обработки больших объёмов данных.",
    "The main project here is mc.rs, our own implementation of Minecraft Java Edition in Rust on an ECS architecture. It brings together a server, a client and a set of standalone libraries for world data, generation, the network protocol and rendering.":
      "Основной проект направления — mc.rs, собственная реализация Minecraft Java Edition на Rust с использованием архитектуры ECS. Проект объединяет сервер, клиент и набор независимых библиотек для работы с игровым миром, генерацией, сетевым протоколом и рендерингом.",
    Simulation:
      "Симуляция",
    "World generation":
      "Генерация миров",
    "Game platforms and virtual worlds":
      "Игровые платформы и виртуальные миры",
    "PfauMC and Creative+ let us put our engineering into live game products, watch how it behaves under real load and hear back from players.":
      "PfauMC и Creative+ позволяют нам применять инженерные разработки в действующих игровых продуктах, наблюдать за их поведением под реальной нагрузкой и получать обратную связь от пользователей.",
    "We build server infrastructure, game mechanics, management tools and systems that extend what players and content creators can do.":
      "Мы создаём серверную инфраструктуру, игровые механики, инструменты управления и системы, расширяющие возможности игроков и авторов контента.",
    "Game design":
      "Геймдизайн",
    Infrastructure:
      "Инфраструктура",
    "Creative tools":
      "Инструменты для авторов",
    "Developer tools and artificial intelligence":
      "Инструменты разработки и искусственный интеллект",
    "We look for ways to raise software quality when developers and AI agents work on the same code.":
      "Мы исследуем способы повышения качества программного обеспечения при совместной работе разработчиков и ИИ-агентов.",
    "We build linters, static analysis tools and integrations that automatically find bugs, redundant code and broken architecture rules.":
      "Создаём линтеры, инструменты статического анализа и интеграции для автоматического обнаружения ошибок, избыточного кода и нарушений архитектурных принципов.",
    "Our tools cover several programming languages and fit into the development workflows people already use.":
      "Наши инструменты охватывают несколько языков программирования и интегрируются в привычные процессы разработки.",
    "Static analysis":
      "Статический анализ",
    "AI agents":
      "ИИ-агенты",
    "How our projects connect":
      "Как связаны наши проекты",
    "Every Pfau Labs project lives in a shared engineering environment.":
      "Каждый проект Pfau Labs существует в общей инженерной среде.",
    "We build tools we use ourselves, try new approaches to development and bring what works into our own products. Real-world operation shows the limits of existing technology and shapes new research questions. The results of one project can become the foundation for several others.":
      "Мы создаём инструменты, которыми пользуемся сами, исследуем новые подходы к разработке и внедряем полученные решения в собственные продукты. Реальные условия эксплуатации помогают выявлять ограничения существующих технологий и формируют новые исследовательские задачи. Результаты работы над одним проектом могут стать основой для нескольких других.",
    "Lab work cycle":
      "Цикл работы лаборатории",
    Research:
      "Исследования",
    "Research and experiments.":
      "Исследования и эксперименты.",
    "We read the source, test hypotheses and write down the method behind every measurement. Results go to the blog.":
      "Читаем исходный код, проверяем гипотезы и описываем методику каждого измерения. Результаты публикуем в блоге.",
    "Linters, static analysis and development tools.":
      "Линтеры, статический анализ и инструменты разработки.",
    "Linters, static analysis and AI agent integrations that we use in our own work.":
      "Линтеры, статический анализ и интеграции для ИИ-агентов, которыми мы пользуемся сами.",
    "Core Technologies":
      "Базовые технологии",
    "Game engines, libraries, infrastructure.":
      "Игровые движки, библиотеки, инфраструктура.",
    "Our engine, shared libraries and server infrastructure.":
      "Наш движок, общие библиотеки и серверная инфраструктура.",
    Products:
      "Продукты",
    "PfauMC, Creative+ and other products.":
      "PfauMC, Creative+ и другие продукты.",
    "Live products where the technology meets real players and real load.":
      "Действующие продукты, где технологии встречаются с реальными игроками и реальной нагрузкой.",
    Feedback:
      "Обратная связь",
    "Operation, feedback and new problems.":
      "Эксплуатация, обратная связь и новые задачи.",
    "Running the products shows where today's technology falls short. Those limits become the next research questions, and the cycle starts again.":
      "Эксплуатация продуктов показывает, где возможностей текущих технологий не хватает. Эти ограничения становятся новыми исследовательскими задачами, и цикл начинается заново.",
    "From problem to solution":
      "От задачи к решению",
    Problem:
      "Задача",
    Solution:
      "Решение",
    "All developer tools":
      "Все инструменты разработки",
    "Restoring griefed builds and tracking where stolen items went.":
      "Восстановление разрушенных построек и отслеживание перемещения украденных предметов.",
    "Voice chat between players who use different voice mods.":
      "Голосовое общение игроков, использующих разные голосовые модификации.",
    "Viewing 3D models of Minecraft builds right in the browser.":
      "Просмотр трёхмерных моделей построек Minecraft непосредственно в браузере.",
    "Catching bugs and redundant code automatically when working with AI agents.":
      "Автоматическое выявление ошибок и избыточного кода при использовании ИИ-агентов.",
    "Reusing Java and Kotlin analysis logic.":
      "Повторное использование логики анализа Java и Kotlin.",
    "Our principles":
      "Наши принципы",
    "We study the source code, test hypotheses and document the results. Every measurement comes with a description of the method.":
      "Изучаем исходный код, проверяем гипотезы и документируем результаты. Каждое измерение сопровождаем описанием методики.",
    "Putting it to work":
      "Практическое применение",
    "We take our work to a working state, ship it in our own products and keep supporting it after release.":
      "Доводим разработки до рабочего состояния, внедряем их в собственные продукты и продолжаем поддерживать после выпуска.",
    Performance:
      "Производительность",
    "We look for ways to build larger worlds, more complex simulations and more efficient systems.":
      "Исследуем способы создания более масштабных миров, сложных симуляций и эффективных систем.",
    "Open technology":
      "Открытые технологии",
    "We publish libraries, tools and research results so other developers can study, use and build on them.":
      "Публикуем библиотеки, инструменты и результаты исследований, чтобы другие разработчики могли изучать, использовать и развивать их.",
    "The people behind Pfau Labs":
      "Люди, стоящие за Pfau Labs",
    "What brings us together is an interest in hard engineering problems and the chance to build, together, the technology we use ourselves.":
      "Нас объединяет интерес к сложным инженерным задачам и возможность вместе создавать технологии, которыми мы пользуемся сами.",
    "Independent engineering.":
      "Независимая инженерия.",
    "Open foundations.":
      "Открытые основы.",
    "Creative freedom.":
      "Свобода творчества.",
    "Most of our projects are open source. We share technical solutions, publish research results and invite developers to take part in our projects.":
      "Большая часть наших проектов доступна с открытым исходным кодом. Мы делимся техническими решениями, публикуем результаты исследований и приглашаем разработчиков участвовать в развитии наших проектов.",
    "Creative+ — Visual Scripting Editor": "Creative+ — визуальный редактор скриптов",
    Close: "Закрыть",
    Expand: "Развернуть",
    Play: "Воспроизвести",
    Pause: "Пауза",
    "Reset layout": "Сбросить расположение",
    "Read our blog":
      "Читать блог",
    "Who works on what.": "Кто чем занимается.",
    // 404
    "Page not found": "Страница не найдена",
    "This page doesn't exist.": "Такой страницы нет.",
    "It may have moved, or the link has a typo.": "Возможно, она переехала или в ссылке опечатка.",
    // Blog
    "Technical articles, research and experiments from the Pfau Labs engineering team.":
      "Технические статьи, исследования и эксперименты инженерной команды Pfau Labs.",
    "Notes from the lab: engine, tools, worlds.": "Заметки из лаборатории: движок, инструменты, миры.",
    "Search titles, descriptions and text": "Поиск по заголовкам, описаниям и тексту",
    "Search posts": "Поиск по статьям",
    Tag: "Тег",
    "All tags": "Все теги",
    Author: "Автор",
    "All authors": "Все авторы",
    Sort: "Сортировка",
    "Newest first": "Сначала новые",
    "Oldest first": "Сначала старые",
    Tags: "Теги",
    "Nothing found.": "Ничего не найдено.",
    "Updated {date}": "Обновлено {date}",
    "Loading…": "Загрузка…",
    Contents: "Содержание",
    "On this page": "На этой странице",
    "Pfau Labs articles about {tag}.": "Статьи Pfau Labs о {tag}.",
    "Tagged · {n}": "С тегом · {n}",
    "Also mentioned in · {n}": "Также упоминается в · {n}",
    "These posts name “{tag}” but don't have the tag. Add it to their front matter if it fits.":
      "В этих статьях упоминается «{tag}», но тега нет. Если подходит, добавьте его во front matter.",
    "{n} min read": "{n} мин чтения",
    Draft: "Черновик",
    Copy: "Копировать",
    Copied: "Скопировано",
    // Team
    "The people behind Pfau Labs.": "Люди, которые делают Pfau Labs.",
    "{name}, {role} at Pfau Labs.": "{name}, {role} в Pfau Labs.",
    Articles: "Статьи",
    // Projects
    "Open-source engines, tools, linters and plugins from Pfau Labs and its team.":
      "Открытые движки, инструменты, линтеры и плагины от Pfau Labs и её команды.",
    "Engines, tools and plugins we build and maintain. Most of them are open source.":
      "Движки, инструменты и плагины, которые мы создаём и поддерживаем. Большинство — с открытым кодом.",
    "From the team": "От команды",
    Source: "Исходники",
    Website: "Сайт",
    "{n} stars on GitHub": "Звёзд на GitHub: {n}",
    Featured: "Избранное",
    "Lab projects": "Проекты лаборатории",
    Category: "Категория",
    All: "Все",
    Minecraft: "Minecraft",
    "Developer Tools": "Инструменты разработчика",
    Libraries: "Библиотеки",
    Applications: "Приложения",
    Games: "Игры",
  },
  ja: {
    // Layout
    Home: "ホーム",
    Blog: "ブログ",
    Projects: "プロジェクト",
    Team: "チーム",
    About: "概要",
    "Toggle navigation": "メニューを開閉",
    "Toggle theme": "テーマを切り替え",
    "Switch to light theme": "ライトテーマに切り替え",
    "Switch to dark theme": "ダークテーマに切り替え",
    "Independent engineering. Open foundations. Creative freedom.":
      "独立したエンジニアリング。オープンな基盤。創造の自由。",
    Lab: "ラボ",
    Code: "コード",
    Language: "言語",
    // Home
    "Systems · Simulation · Creativity": "システム · シミュレーション · クリエイティビティ",
    "Engineered for": "エンジニアリングで、",
    "imagination.": "想像力を形に。",
    "Building the technology behind the next generation of virtual worlds.":
      "次世代の仮想世界を支える技術をつくっています。",
    "Read the blog": "ブログを読む",
    "About us": "私たちについて",
    "The engine and the product, together.": "エンジンとプロダクトを、ひとつに。",
    "The engine makes complex worlds possible, the editor makes them buildable, and Creative is where people build them together. Real players show us what to fix next.":
      "エンジンが複雑な世界を可能にし、エディターがそれをつくれるものにし、Creative で人々が一緒に世界をつくります。次に何を直すべきかは、実際のプレイヤーが教えてくれます。",
    "About the lab": "ラボについて",
    "From the blog": "ブログから",
    "All posts →": "すべての記事 →",
    // About
    "Pfau Labs is an independent engineering lab building technology for virtual worlds: game engines, developer tools and live game platforms.":
      "Pfau Labs は、仮想世界のための技術をつくる独立系エンジニアリングラボです。ゲームエンジン、開発者ツール、稼働中のゲームプラットフォームを手がけています。",
    "An independent engineering lab building technology for":
      "仮想世界のための技術をつくる、",
    "virtual worlds.":
      "独立系エンジニアリングラボ。",
    "Pfau Labs brings together developers who explore what modern technology can do, build their own tools and use them in real products.":
      "Pfau Labs には、最新技術の可能性を探り、自分たちでツールをつくり、それを実際のプロダクトで使う開発者が集まっています。",
    "The lab grew out of the PfauMC Minecraft server and its community. As the project grew, it kept raising new engineering problems: performance, game system architecture, scaling and tools for developers.":
      "ラボの出発点は Minecraft サーバー PfauMC とそのコミュニティです。プロジェクトが成長するにつれ、パフォーマンス、ゲームシステムの設計、スケーリング、開発者向けツールといった新しい技術課題が次々に生まれました。",
    "Today these problems have become research and development directions of their own.":
      "現在、これらの課題はそれぞれ独立した研究開発の分野になっています。",
    "Explore projects":
      "プロジェクトを見る",
    "Meet the team":
      "チームを見る",
    "Lab in numbers":
      "数字で見るラボ",
    "Team members":
      "メンバー",
    "GitHub stars":
      "GitHub スター",
    Languages:
      "言語",
    "What we work on":
      "取り組んでいる分野",
    Technologies:
      "技術",
    "Game engines and simulation":
      "ゲームエンジンとシミュレーション",
    "We study the architecture of high-performance game systems, ways to model virtual worlds and to process large amounts of data efficiently.":
      "高性能なゲームシステムのアーキテクチャ、仮想世界のモデリング手法、大量のデータを効率よく処理する方法を研究しています。",
    "The main project here is mc.rs, our own implementation of Minecraft Java Edition in Rust on an ECS architecture. It brings together a server, a client and a set of standalone libraries for world data, generation, the network protocol and rendering.":
      "中心となるプロジェクトは mc.rs です。ECS アーキテクチャを採用し、Rust で Minecraft Java Edition を独自に実装しています。サーバー、クライアント、そしてワールドデータ・生成・ネットワークプロトコル・描画のための独立したライブラリ群で構成されています。",
    Simulation:
      "シミュレーション",
    "World generation":
      "ワールド生成",
    "Game platforms and virtual worlds":
      "ゲームプラットフォームと仮想世界",
    "PfauMC and Creative+ let us put our engineering into live game products, watch how it behaves under real load and hear back from players.":
      "PfauMC と Creative+ では、私たちの技術を稼働中のゲームに投入し、実際の負荷の下での挙動を確かめ、プレイヤーからのフィードバックを受け取っています。",
    "We build server infrastructure, game mechanics, management tools and systems that extend what players and content creators can do.":
      "サーバーインフラ、ゲームメカニクス、管理ツール、そしてプレイヤーやクリエイターにできることを広げるシステムをつくっています。",
    "Game design":
      "ゲームデザイン",
    Infrastructure:
      "インフラ",
    "Creative tools":
      "クリエイティブツール",
    "Developer tools and artificial intelligence":
      "開発者ツールと AI",
    "We look for ways to raise software quality when developers and AI agents work on the same code.":
      "開発者と AI エージェントが同じコードに取り組むとき、ソフトウェアの品質をどう高めるかを研究しています。",
    "We build linters, static analysis tools and integrations that automatically find bugs, redundant code and broken architecture rules.":
      "バグや冗長なコード、設計ルールの違反を自動で見つけるリンター、静的解析ツール、連携機能をつくっています。",
    "Our tools cover several programming languages and fit into the development workflows people already use.":
      "ツールは複数のプログラミング言語に対応し、普段の開発フローにそのまま組み込めます。",
    "Static analysis":
      "静的解析",
    "AI agents":
      "AI エージェント",
    "How our projects connect":
      "プロジェクトのつながり",
    "Every Pfau Labs project lives in a shared engineering environment.":
      "Pfau Labs のすべてのプロジェクトは、共通のエンジニアリング環境の中にあります。",
    "We build tools we use ourselves, try new approaches to development and bring what works into our own products. Real-world operation shows the limits of existing technology and shapes new research questions. The results of one project can become the foundation for several others.":
      "自分たちが使うツールをつくり、新しい開発手法を試し、うまくいったものを自社プロダクトに取り入れています。実際の運用から既存技術の限界が見え、それが次の研究テーマになります。ひとつのプロジェクトの成果が、ほかのいくつものプロジェクトの土台になることもあります。",
    "Lab work cycle":
      "ラボの開発サイクル",
    Research:
      "研究",
    "Research and experiments.":
      "研究と実験。",
    "We read the source, test hypotheses and write down the method behind every measurement. Results go to the blog.":
      "ソースを読み、仮説を検証し、すべての計測に手法を書き添えます。結果はブログで公開しています。",
    "Linters, static analysis and development tools.":
      "リンター、静的解析、開発ツール。",
    "Linters, static analysis and AI agent integrations that we use in our own work.":
      "私たち自身も使っているリンター、静的解析、AI エージェント連携。",
    "Core Technologies":
      "コア技術",
    "Game engines, libraries, infrastructure.":
      "ゲームエンジン、ライブラリ、インフラ。",
    "Our engine, shared libraries and server infrastructure.":
      "自社エンジン、共通ライブラリ、サーバーインフラ。",
    Products:
      "プロダクト",
    "PfauMC, Creative+ and other products.":
      "PfauMC、Creative+ などのプロダクト。",
    "Live products where the technology meets real players and real load.":
      "技術が実際のプレイヤーと実際の負荷に出会う、稼働中のプロダクト。",
    Feedback:
      "フィードバック",
    "Operation, feedback and new problems.":
      "運用、フィードバック、新しい課題。",
    "Running the products shows where today's technology falls short. Those limits become the next research questions, and the cycle starts again.":
      "プロダクトを運用すると、いまの技術が足りない部分が見えてきます。その限界が次の研究テーマになり、サイクルがまた始まります。",
    "From problem to solution":
      "課題から解決へ",
    Problem:
      "課題",
    Solution:
      "解決",
    "All developer tools":
      "開発者ツール一覧",
    "Restoring griefed builds and tracking where stolen items went.":
      "荒らされた建築物の復元と、盗まれたアイテムの行方の追跡。",
    "Voice chat between players who use different voice mods.":
      "異なるボイス MOD を使うプレイヤー同士の音声会話。",
    "Viewing 3D models of Minecraft builds right in the browser.":
      "Minecraft の建築物の 3D モデルをブラウザで直接見る。",
    "Catching bugs and redundant code automatically when working with AI agents.":
      "AI エージェントと開発するときに、バグや冗長なコードを自動で見つける。",
    "Reusing Java and Kotlin analysis logic.":
      "Java と Kotlin の解析ロジックの再利用。",
    "Our principles":
      "私たちの原則",
    "We study the source code, test hypotheses and document the results. Every measurement comes with a description of the method.":
      "ソースコードを調べ、仮説を検証し、結果を記録します。すべての計測には手法の説明を添えます。",
    "Putting it to work":
      "実践",
    "We take our work to a working state, ship it in our own products and keep supporting it after release.":
      "つくったものは動く状態まで仕上げ、自社プロダクトに導入し、リリース後も支え続けます。",
    Performance:
      "パフォーマンス",
    "We look for ways to build larger worlds, more complex simulations and more efficient systems.":
      "より大きな世界、より複雑なシミュレーション、より効率的なシステムをつくる方法を探っています。",
    "Open technology":
      "オープンな技術",
    "We publish libraries, tools and research results so other developers can study, use and build on them.":
      "ライブラリ、ツール、研究成果を公開し、ほかの開発者が学び、使い、発展させられるようにしています。",
    "The people behind Pfau Labs":
      "Pfau Labs をつくる人たち",
    "What brings us together is an interest in hard engineering problems and the chance to build, together, the technology we use ourselves.":
      "私たちをつなぐのは、難しい技術課題への関心と、自分たちが使う技術を一緒につくれることです。",
    "Independent engineering.":
      "独立したエンジニアリング。",
    "Open foundations.":
      "オープンな基盤。",
    "Creative freedom.":
      "創造の自由。",
    "Most of our projects are open source. We share technical solutions, publish research results and invite developers to take part in our projects.":
      "プロジェクトの多くはオープンソースです。技術的な解決策を共有し、研究成果を公開し、開発者のみなさんの参加を歓迎しています。",
    "Creative+ — Visual Scripting Editor": "Creative+ — ビジュアルスクリプトエディタ",
    Close: "閉じる",
    Expand: "拡大",
    Play: "再生",
    Pause: "一時停止",
    "Reset layout": "配置をリセット",
    "Read our blog":
      "ブログを読む",
    "Who works on what.": "誰が何を担当しているか。",
    // 404
    "Page not found": "ページが見つかりません",
    "This page doesn't exist.": "このページは存在しません。",
    "It may have moved, or the link has a typo.": "移動したか、リンクに誤りがある可能性があります。",
    // Blog
    "Technical articles, research and experiments from the Pfau Labs engineering team.":
      "Pfau Labs エンジニアリングチームによる技術記事、研究、実験。",
    "Notes from the lab: engine, tools, worlds.": "ラボからのノート：エンジン、ツール、世界。",
    "Search titles, descriptions and text": "タイトル・説明・本文を検索",
    "Search posts": "記事を検索",
    Tag: "タグ",
    "All tags": "すべてのタグ",
    Author: "著者",
    "All authors": "すべての著者",
    Sort: "並び替え",
    "Newest first": "新しい順",
    "Oldest first": "古い順",
    Tags: "タグ",
    "Nothing found.": "見つかりませんでした。",
    "Updated {date}": "{date} 更新",
    "Loading…": "読み込み中…",
    Contents: "目次",
    "On this page": "このページの内容",
    "Pfau Labs articles about {tag}.": "{tag} に関する Pfau Labs の記事。",
    "Tagged · {n}": "タグ付き · {n}",
    "Also mentioned in · {n}": "言及している記事 · {n}",
    "These posts name “{tag}” but don't have the tag. Add it to their front matter if it fits.":
      "これらの記事は「{tag}」に触れていますが、タグは付いていません。適切ならフロントマターに追加してください。",
    "{n} min read": "{n} 分で読めます",
    Draft: "下書き",
    Copy: "コピー",
    Copied: "コピーしました",
    // Team
    "The people behind Pfau Labs.": "Pfau Labs を支える人たち。",
    "{name}, {role} at Pfau Labs.": "{name}、Pfau Labs の {role}。",
    Articles: "記事",
    // Projects
    "Open-source engines, tools, linters and plugins from Pfau Labs and its team.":
      "Pfau Labs とそのチームによるオープンソースのエンジン、ツール、リンター、プラグイン。",
    "Engines, tools and plugins we build and maintain. Most of them are open source.":
      "私たちが開発・保守しているエンジン、ツール、プラグイン。そのほとんどはオープンソースです。",
    "From the team": "チームから",
    Source: "ソース",
    Website: "サイト",
    "{n} stars on GitHub": "GitHub のスター {n}",
    Featured: "注目",
    "Lab projects": "ラボのプロジェクト",
    Category: "カテゴリ",
    All: "すべて",
    Minecraft: "Minecraft",
    "Developer Tools": "開発者ツール",
    Libraries: "ライブラリ",
    Applications: "アプリ",
    Games: "ゲーム",
  },
};
