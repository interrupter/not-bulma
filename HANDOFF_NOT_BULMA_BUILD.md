# Handoff: сборка notBulma на Svelte 5 (rollup 5 + Babel 8 + sass 2.x)

Дата: 2026-12-22. Ветка: `main` (HEAD `4c005ba`). Задача фазы: восстановить
рабочую production-сборку `dist/notBulma.js` после обновления тулчейна
(Babel 7→8, sass 1.x→2.x, rollup 4→5). Все изменения confined к
`rollup/standalone.js` (+ пересобранные артефакты `dist/` и
`examples/dist/assets/not-bulma/`).

## 1. Итоговый статус — всё зелёное

| Проверка | Результат |
|---|---|
| `npm run build` | exit 0 |
| `npx eslint ./src` | exit 0 |
| `npm run test:unit` | 79/79 (3 файла) |
| `npm run lint:legacy` | exit 0 («legacy-импорты не найдены») |
| `node --check dist/notBulma.js` | OK |

Артефакты: `dist/notBulma.js` (4 512 516 B, dev, inline sourcemap),
`dist/notBulma.min.js` (406 274 B, terser), `dist/notBulma.css` (79 668 B);
копии всех трёх файлов в `examples/dist/assets/not-bulma/`.

Проверки бандла:
- Корректная IIFE-структура: `var notBulma = (function (exports) { ... })({});`
  (пустой объект-контейнер exports — стандартный вывод rollup; `notBulma`
  получает возвращаемый exports со всеми свойствам, `exports.notLocale` и т.д.).
- **0** ссылок на `rollupPluginBabelHelpers` (и в dev-, и в min-сборке).
- 5 Babel-хелперов инлайнятся: `_inherits`, `_createClass`, `_classCallCheck`,
  `_assertThisInitialized`, `_defineProperty` (Babel 8 использует internal-имена
  с подчёркиванием; `_OverloadYield`/`_applyDecoratedDescriptor` отсеяны
  tree-shaking'ом — неиспользуются, это нормально).
- Smoke-тест под Node (`vm.runInThisContext` + DOM-стабы): парсится и
  выполняется до DOM-интроспекции svelte (`Text.prototype`,
  `get_descriptor(node_prototype, 'firstChild')`) — требуется настоящий браузер;
  для browser-IIFE это ожидаемо. Ключевой failure-режим
  (`ReferenceError: _rollupPluginBabelHelpers_js is not defined`) структурно
  исключён.

## 2. Окружение (verified, без `npm install`)

Node v24.19.0; rollup 5.2.0; @rollup/plugin-babel 7.2.1; @babel/core 8.1.9;
@babel/preset-env 8.1.5; sass 2.3.0; rollup-plugin-svelte 7.2.3;
rollup-plugin-postcss 4.0.2; postcss 8.5.35; core-js 3.51 (не используется
после правки options — см. 3.2).

Внимание: @rollup/plugin-babel 7.2.1 объявляет peer `@babel/core ^7.0.0`;
установлен 8.1.9 — формальное нарушение peer, но сборка работает (проверено).
Не понижать Babel без повторного тестирования.

Особенность Node 24: `require('pkg/package.json')` падает
ERR_PACKAGE_PATH_NOT_EXPORTED у пакетов со строгим `exports`; читать через
`fs.readFileSync`.

## 3. Изменения в `rollup/standalone.js` (три блока)

### 3.1 Шим sass 2.x для rollup-plugin-postcss 4.x

`rollup-plugin-postcss` 4.x вызывает legacy `sass.render()`, который Dart Sass
2.x удалил (только modern API). Шим (строки ~12–73): если `sass.render`
отсутствует, прикручивается реализация поверх `compileStringAsync` /
`compileAsync` с коллбэком `(err, {css, map, stats})`.

Эмпирические находки (все проверены на реальной сборке, не по докам):
- sass 2.x **отвергает legacy function-style importers** (plugin использует их
  для `~module`-импортов) → в шиме намеренно не проводим; проект использует
  только относительные импорты + `includePaths` → `loadPaths`.
- `result.sourceMap` — обычный объект → нужен `JSON.stringify` для postcss.
- `result.loadedUrls` — URL-объекты без `fsFileName` → `fileURLToPath(url)`.
- `compileStringAsync` требует опцию `url` (для sources в sourcemap) →
  `pathToFileURL(file).href`, когда передан `file`.
- `quietDeps: true` глушит предупреждения со стороны bulma (node_modules).
- Маппинг outputStyle: nested/compact/expanded → `expanded`;
  compressed → `compressed`; `indentedSyntax` → `syntax: "indented"`.

### 3.2 Опции Babel 8

- preset-env: удалены `corejs: 3` и `useBuiltIns: "usage"` (в Babel 8 не
  поддерживаются). Полифилы core-js не инжектятся — для targets
  `"> 5%, not dead"` это приемлемо (современные браузеры).
- `@babel/plugin-proposal-private-methods` → `@babel/plugin-transform-private-methods`;
  `@babel/plugin-proposal-class-properties` → `@babel/plugin-transform-class-properties`
  (v7 proposal-имена удалены в Babel 8).
- Оба плагина стоят **первыми** в списке plugins. Без них сборка падает:
  `SyntaxError: Missing class properties transform` на `src/frame/common.js:30`
  (в Babel 8 transform-классов больше не включает class-properties/private-methods
  автоматически).
- `babelHelpers: "bundled"` сохранён (см. 3.3).

### 3.3 Плагин `babel-helpers-virtual-module` — root cause и доказательство

**Симптом (до фикса):** IIFE-вызов в `dist/notBulma.js` был
`})({}, _rollupPluginBabelHelpers_js)` → `ReferenceError` при загрузке
(440 ссылок). Rollup предупреждал «Unresolved dependencies:
rollupPluginBabelHelpers.js» + «Missing global variable name ... guessing»,
но завершался с кодом 0.

**Root cause (доказано эмпирически):** rollup 5.2.0 **молча не вызывает
plugin-хуки в object-form** (`{ filter, handler }`). @rollup/plugin-babel 7.x
объявляет `resolveId`/`load` для своего виртуального модуля хелперов
(`\0rollupPluginBabelHelpers.js`) именно в object-form. Цепочка доказательств:
1. Обёртки-логи вокруг хуков плагина: object-form `transform` **вызывается** и
   инжектит `import { inherits, createClass, ... } from '\0rollupPluginBabelHelpers.js'`;
2. object-form `resolveId` **ни разу не вызывается** (лог-обёртка молчит);
3. function-form хуки (наш плагин) null-byte id получают корректно.

Итог: rollup не может разрешить импорт → молча экстернализует модуль и
«угадывает» имя глобальной переменной.

**Фикс** (строки ~150–176): function-form плагин, воспроизводящий хуки самого
плагина: `resolveId` возвращает id как есть; `load` возвращает
`require("@babel/core").buildExternalHelpers(null, "module")`
(проверено на Babel 8.1.9 — ESM-строка 43 894 символа). Сохраняет семантику
`babelHelpers: "bundled"` (одна общая копия хелперов) — в отличие от
`"inline"` (дублирование в каждом модуле). `require` доступен, т.к. файл
подключён через `createRequire` (см. 3.1).

Проверка фикса: минимальный repro (виртуальный модуль + object-form-плагин) —
exit 0, без предупреждений, хелперы инлайнятся, 0 ссылок; полная oracle-сборка —
exit 0, «created dist/notBulma.js in 7.6s».

## 4. Известный несмертельный шум (не фиксировался)

- sass: ~15 deprecated-предупреждений `@import` (корень — `src/scss/style.scss`,
  единственный scss-вход, `src/index.js:1`). В dart-sass 2.x `@import`
  deprecated; будущая миграция на `@use`.
- svelte: `const_tag_deprecated` (`{@const}` в
  `src/frame/components/navigation/side/ui.item.label.svelte`),
  `a11y_no_static_element_interactions` (`side/ui.trigger.svelte`),
  `state_referenced_locally` (`ui.generic.selector.svelte`), circular
  dependencies внутри svelte internals — все предсуществовали фиксам сборки.
- `.babelrc` удалён на более ранней фазе (был пустым `{}`); сборки работает без
  него; `babel.config.*` отсутствует.

## 5. Файл-сирота `navigation.svelte.js`

`src/frame/components/navigation/navigation.svelte.js` — 0 байт, ноль
импортеров (grep по всему `src`; совпадения в `elements/list/endless` — это
другой файл `ui.endless.list.navigation.svelte`). Реакция не принималась —
вне задачи сборки. Соседи `menu.svelte.js` (9 378 B), `side.menu.svelte.js`
(6 271 B), `top.menu.svelte.js` (2 988 B) содержательные и используются.

## 6. Рабочее дерево

`git status` содержит накопленные изменения более ранних фаз (lint-чистка
`src/`, удаление `cypress/`, правки `eslint.config.mjs`, `package.json`,
`bin/build.sh`, `.storybook/main.js`, `README.md`; бэкап —
`wip-backup-before-lint-cleanup.patch` в корне workspace). Изменения **этой**
(сборочной) фазы: `rollup/standalone.js`, `dist/*`,
`examples/dist/assets/not-bulma/*` (пересобранные артефакты) и этот документ.

`dist/` отличается от HEAD by design: коммитнутый dist собран старым
тулчейном; byte-identity не требовалась — требование было runtime-корректность.

## 7. Воспроизведение

Oracle-сборка (~8 c):
```
cd original && NODE_ENV=development ./node_modules/.bin/rollup -c ./rollup/standalone.js --environment ENV:development
```
Полная (`bin/build.sh`): `npm run build` — очищает `dist/`, гоняет eslint,
rollup (dev), terser, копирует артефакты в `examples/dist/assets/not-bulma/`.
`ENV=development` включает babel-плагин (при `ENV=test|debug` он отключён
условием в конфиге).