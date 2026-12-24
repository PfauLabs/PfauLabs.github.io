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
    "An independent engineering lab building simulation engines, creative tools and":
      "Независимая инженерная лаборатория: создаём движки симуляции, творческие инструменты и",
    "interactive virtual worlds.": "интерактивные виртуальные миры.",
    "Pfau Labs grew out of the PfauMC Minecraft server and community. Today it also makes its own engine, tools and plugins. PfauMC stays its own product with its own community.":
      "Pfau Labs выросла из Minecraft-сервера и сообщества PfauMC. Сегодня лаборатория делает и собственный движок, инструменты и плагины. PfauMC остаётся отдельным продуктом со своим сообществом.",
    "Who works on what.": "Кто чем занимается.",
    "How we work": "Как мы работаем",
    "Understand deeply": "Глубоко разбираться",
    "Measure, read the source, write down why. Numbers always come with a method.":
      "Измеряем, читаем исходники, записываем почему. Цифры — всегда вместе с методикой.",
    "Build deliberately": "Делать осознанно",
    "Take the chosen work to a working state and keep supporting it.":
      "Доводим выбранное до рабочего состояния и продолжаем поддерживать.",
    "Performance as possibility": "Производительность как возможность",
    "Speed matters when it means bigger worlds and more things to simulate.":
      "Скорость важна, когда она даёт большие миры и больше того, что можно симулировать.",
    "Open foundations": "Открытые основы",
    "Libraries, plugins and tools others can study, extend and reuse.":
      "Библиотеки, плагины и инструменты, которые другие могут изучать, расширять и переиспользовать.",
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
    "An independent engineering lab building simulation engines, creative tools and":
      "シミュレーションエンジン、クリエイティブツール、そして",
    "interactive virtual worlds.": "インタラクティブな仮想世界をつくる独立系エンジニアリングラボ。",
    "Pfau Labs grew out of the PfauMC Minecraft server and community. Today it also makes its own engine, tools and plugins. PfauMC stays its own product with its own community.":
      "Pfau Labs は Minecraft サーバーとコミュニティ PfauMC から生まれました。現在は独自のエンジン、ツール、プラグインも開発しています。PfauMC はこれからも独自のコミュニティを持つ独立したプロダクトです。",
    "Who works on what.": "誰が何を担当しているか。",
    "How we work": "私たちの働き方",
    "Understand deeply": "深く理解する",
    "Measure, read the source, write down why. Numbers always come with a method.":
      "計測し、ソースを読み、理由を書き残す。数字には必ず手法を添えます。",
    "Build deliberately": "意図をもってつくる",
    "Take the chosen work to a working state and keep supporting it.":
      "選んだものは動く状態まで仕上げ、その後も支え続けます。",
    "Performance as possibility": "可能性としてのパフォーマンス",
    "Speed matters when it means bigger worlds and more things to simulate.":
      "速さが意味を持つのは、より大きな世界と、より多くのシミュレーションにつながるときです。",
    "Open foundations": "オープンな基盤",
    "Libraries, plugins and tools others can study, extend and reuse.":
      "誰もが学び、拡張し、再利用できるライブラリ、プラグイン、ツール。",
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
