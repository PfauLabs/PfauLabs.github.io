# Контент сайта Pfau Labs

Весь контент — файлы в `src/content/`. Бэкенда, базы данных и CMS нет: правите файл, коммитите в `main`, CI собирает и публикует сайт.

```
src/content/
  posts/<slug>/index.mdx   статьи (одна директория — одна статья, рядом её картинки и компоненты)
  team/<id>.yml            участники
  projects.yml             каталог проектов
  github.json              кеш данных GitHub (генерируется, руками не правится)
```

```sh
npm install
npm run dev      # http://localhost:5173, черновики видны
npm run check    # проверка метаданных всего контента
npm run build    # production-сборка в dist/ (черновиков нет)
```

Ошибки в метаданных (нет заголовка, неизвестный автор, неверная дата, повтор slug…) валят `check`, `dev` и `build` с указанием файла и поля.

## Статья

1. Скопируйте шаблон: `cp -r src/content/posts/article-template src/content/posts/my-article`
   (имя директории станет адресом: `/blog/my-article`).
2. Удалите из копии то, что не нужно (`TickBudget.jsx`, `diagram.svg`), заполните front matter и напишите текст.
3. `npm run dev` → откройте `/blog/my-article`.
4. Когда готово: `status: published`, `npm run build`, коммит, пуш в `main`.

Статья сама появится в каталоге, на главной (три последние), на странице тегов, в профилях авторов, в RSS и sitemap. Маршруты и списки руками не правятся.

### Метаданные

| Поле | Обязательно | Описание |
| --- | --- | --- |
| `title` | да | Заголовок. Если есть `:` — в кавычках. |
| `description` | да | 1–2 предложения: каталог, поиск, RSS, Open Graph. |
| `authors` | да | Список id участников (имена файлов в `team/`): `[andrey-pfau]`. |
| `date` | да | Дата публикации, `YYYY-MM-DD`. |
| `updated` | нет | Дата обновления, не раньше `date`. |
| `tags` | нет | `[Rust, ECS]`. |
| `cover` | нет | Обложка относительно файла: `./cover.png`. Используется в карточке и Open Graph. |
| `status` | да | `draft` или `published`. |
| `slug` | нет | URL; по умолчанию имя директории. Только `a-z`, `0-9`, `-`. |

Время чтения считается автоматически.

### Что можно писать

Формат — [MDX](https://mdxjs.com/): Markdown + JSX. Работают:

- Markdown, таблицы, сноски `[^1]`, списки задач (GFM).
- Код в ```` ```lang ```` — подсветка (Shiki, светлая/тёмная тема) и кнопка «Copy».
- Формулы: `$inline$` и блоки `$$ … $$` (KaTeX).
- Картинки рядом со статьёй: `![Подпись](./image.png)`.
- `<Callout type="note|tip|warning|danger" title="…">…</Callout>` — доступен без импорта.
- HTML-теги (в JSX-синтаксисе: `className`, самозакрывающиеся `<br />`).
- Оглавление строится из заголовков `##` и `###` автоматически.

В MDX символы `{`, `}` и `<` в обычном тексте нужно экранировать (`\{`) или брать в `` `код` ``.

## Интерактивный компонент

Компонент одной статьи лежит в её директории и импортируется в начале `index.mdx`:

```mdx
import MyChart from "./MyChart.jsx";

<MyChart points={[1, 2, 3]} />
```

Это обычный React-компонент (пример — `article-template/TickBudget.jsx`: график на SVG со слайдером). Можно использовать любые пакеты из `package.json`. Код компонента загружается только вместе со статьёй.

Если компонент нужен во многих статьях — добавьте его в `src/components/Mdx.jsx` в `mdxComponents`, и он станет доступен везде без импорта.

## Черновики

- `status: draft` — статья видна только в `npm run dev` (с плашкой Draft), в production-сборку, RSS и sitemap не попадает.
- Посмотреть production-сборку вместе с черновиками: `DRAFTS=1 npm run build && npm run preview`.
- Метаданные черновиков тоже проверяются, так что сломанный черновик ломает сборку — это сделано намеренно.
- Черновик можно держать в отдельной ветке и открыть PR: CI соберёт его и проверит.

## Участник команды

Создайте `src/content/team/<id>.yml`, где `<id>` — kebab-case, он станет адресом `/team/<id>`:

```yaml
name: Jane Doe
role: Engine developer
focus: Rendering, worldgen
bio: |
  Пара предложений о себе.
github: janedoe               # аватар и ссылка на GitHub
# avatar: /avatars/jane.jpg   # необязательно: файл в public/avatars/ или полный URL
links:
  - { label: Website, url: https://example.com }
  - { label: Mastodon, url: https://mastodon.social/@jane }
repos:                        # публичные репозитории для профиля
  - janedoe/some-project
  - PfauLabs/mcrs
```

Обязательно только `name`. Профиль, карточка на `/team` и `/about`, фильтр авторов в блоге появятся сами. Компоненты и маршруты не нужны.

## GitHub-репозиторий в профиле

Добавьте `owner/name` в `repos:` своего файла в `team/`. Данные (описание, язык, звёзды, форки, дата обновления, темы, ссылка) подтягиваются на этапе сборки:

- CI запускает `npm run github` перед каждой сборкой и раз в сутки по расписанию. Токен — встроенный `GITHUB_TOKEN` Actions, в клиент он не попадает.
- Результат пишется в `src/content/github.json`, сайт читает только его. Браузер к GitHub API не обращается.
- Если GitHub недоступен, остаются последние полученные данные (кеш Actions, затем закоммиченный файл). Если данных нет вовсе, карточка покажет то, что есть в конфиге.
- Локально: `npm run github` (опционально `GITHUB_TOKEN=… npm run github`). Изменения `github.json` можно коммитить — это обновит резервную копию.

## Проект

Каталог `/projects` — это `src/content/projects.yml` плюс все репозитории из профилей участников.

```yaml
- repo: PfauLabs/mcrs        # данные подтянутся из GitHub
  name: mc.rs                # необязательно: переопределяет имя из GitHub
  url: https://mc.rs/        # необязательно: сайт проекта
  description: …             # необязательно: переопределяет описание из GitHub
  members: [andrey-pfau]     # необязательно: кто работает над проектом

- name: PfauMC               # проект без репозитория
  url: https://pfaumc.io/
  description: …
```

Нужно `repo` или `name`. Дубликаты исключены: один и тот же репозиторий в `projects.yml` и в нескольких профилях — одна карточка со всеми участниками. Повтор внутри `projects.yml` — ошибка сборки. Проекты из `projects.yml` идут первым блоком, личные репозитории участников — блоком «From the team».

## SEO

Генерируется при `npm run build` (`scripts/postbuild.js`): отдельный HTML на каждую страницу с title, description, canonical и Open Graph, `404.html`, `sitemap.xml`, `rss.xml`. Адрес сайта задан в `SITE` в `scripts/content.js`.
