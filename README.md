# not-bulma

UI-компоненты и фреймворк приложения на основе [Bulma CSS](https://bulma.io), написанные на [Svelte 5](https://svelte.dev) (runes).

Версия пакета: **2.x**. Требуется **Svelte 5** — библиотека использует `$props`, `$state`, `$derived` и несовместима с Svelte 4.

## Что входит

- **`Elements`** — библиотека UI-компонентов, сгруппированных по подпространствам:
  - `Elements.Buttons` — кнопки, переключатели, ряды кнопок;
  - `Elements.Forms` — компоненты с интеграцией индикации валидации и обвязкой для форм, создаваемых стандартным форм-билдером (`UIForm`);
  - `Elements.Inputs` — «голые» компоненты без форм-обвязок: для построения нестандартных форм и сложных элементов интерфейса;
  - `Elements.Lists` — списки, в том числе `list.select` с группировкой;
  - `Elements.Navigations` — navbar, burger-меню;
  - `Elements.Modals`, `Elements.Notifications`, `Elements.Layouts`, `Elements.Icons`, `Elements.Images`, `Elements.Links`, `Elements.Blocks`, `Elements.Various` — модальные окна, уведомления, раскладка, иконки, изображения, ссылки и пр.
- **`Frame`** — фреймворк приложения: CRUD-контроллер (`notCRUD`), контроллер/роутер (`notController`), API-слой (`notAPI`), конструктор форм (`UIForm`, `notForm`, `notFormRules`, `notFormSet`), таблица (`notTable`), хлебные крошки, меню, интерфейсы (`notInterface`), общие утилиты (`notCommon`).
- **`Locale`** — сервис локализации: `notLocale`, хранище `LOCALE` и функция `say(phrase, params)` для перевода строк.

Также из корня пакета экспортируются `COMPONENTS`, `FIELDS`, `VARIANTS`, `notFormUtils`.

## Требования

- Node.js **>= 22.22** (актуально для сборки из исходников; для готового `dist`-бандла ограничений нет);
- **Svelte 5** в проекте-потребителе;
- бандлер с поддержкой **SCSS**, если вы импортируете исходники (готовый `dist/notBulma.js` уже содержит всё включённое).

## Установка

```bash
npm install not-bulma bulma svelte
```

## Быстрый старт

### С бандлером (Vite / Rollup / SvelteKit)

Импорт из исходников автоматически подключает SCSS библиотеки (`src/scss/style.scss`, который тянет utilities из Bulma), поэтому бандлер должен уметь компилировать SCSS (нужен пакет `sass`):

```svelte
<script>
    import { Elements } from "not-bulma";
</script>

<Elements.Buttons.UIButton title="Нажать" color="is-primary" />
```

Использование фреймворка:

```js
import { Frame, notCRUD, notController } from "not-bulma";
```

### Без бандлера (standalone-сборка)

Скрипты сборки (`npm run build`) кладут в `dist/` IIFE-бандл с глобальной переменной `notBulma` и отдельный CSS:

```html
<link rel="stylesheet" href="notBulma.css" />
<script src="notBulma.js"></script>
<script>
    const { svelte, Elements } = notBulma;
    // svelte.mount(...) / svelte.unmount(...) — см. examples/
</script>
```

## Локализация

`notLocale` — синглтон-сервис локализации; `say` возвращает строку из словаря с подстановкой параметров, а при неизвестном ключе возвращает сам ключ (ошибка уходит в `notCommon.debug`):

```js
import { notLocale, say, LOCALE } from "not-bulma";

notLocale.set({ "not-node:hello": "Привет!" }); // словарь + сохранение в storage

say("not-node:hello"); // → "Привет!"
LOCALE.subscribe((dict) => { ... });            // реактивное хранище фраз
```

Полный пример загрузки словаря — в `examples/src/js/main.js`.

## Разработка

```bash
npm install          # установка зависимостей (нужен Node >= 22.22)
npm run dev          # параллельно: watch SCSS, watch pug-страницы, watch-сборка JS (chokidar), serve ./examples/dist
npm run build        # production-сборка dist/notBulma.js + notBulma.min.js + notBulma.css
npm run build:dev    # dev-сборка
npm test             # lint + проверка legacy-синтаксиса + юнит-тесты (vitest)
npm run lint         # eslint по src
npm run lint:legacy  # проверка legacy-синтаксиса (scripts/lint-legacy.mjs)
npm run storybook    # Storybook на http://localhost:6006
npm run docs         # генерация jsdoc в docs/ (шаблон устарел — ink-docstrap)
```

Живое демо всех компонентов — в `examples/` (pug-страницы + JS, сборка в `examples/dist/`). Артефакты сборки (`dist/`, `examples/dist/`) и jsdoc-вывод `docs/` в git не хранятся — пересобираются `npm run build` / `npm run dev` / `npm run docs`.

## Структура

```
src/
  elements/   # UI-компоненты (button, form, input, list, navigation, ...)
  frame/      # фреймворк: crud, controller, api, components (form, table), stores
  locale/     # локализация
  scss/       # стили (надстройки над Bulma)
examples/     # демо-страницы компонентов
stories/      # Storybook-истории
rollup/       # конфиг standalone-сборки
bin/          # скрипты сборки
```

## Лицензия

ISC — см. [LICENSE](LICENSE).
