#!/usr/bin/env node
/**
 * CI-защита от возврата legacy .js-дубликатов, удалённых при завершении
 * миграции на Svelte 5 (см. фазы 0–3 плана миграции).
 *
 * Скрипт сканирует исходники src (js, mjs, svelte) на импорты/экспорты из путей,
 * которые ранее разрешались в удалённые legacy-файлы. Любое совпадение — ошибка.
 *
 * Запуск: npm run lint:legacy
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");

// Запрещённые пути импорта (фрагменты source-строки).
// Канонические версии оканчиваются на .svelte.js, поэтому точечные
// суффиксы ('/form', '/index' и т.п.) не задевают канонику.
const FORBIDDEN = [
    { pattern: /(^|[/"'])lib\.mjs$/, file: "src/frame/lib.mjs" },
    { pattern: /form\/form$/, file: "src/frame/components/form/form.js" },
    { pattern: /form\/form\.set$/, file: "src/frame/components/form/form.set.js" },
    {
        pattern: /breadcrumbs\/breadcrumbs$/,
        file: "src/frame/components/breadcrumbs/breadcrumbs.js",
    },
    {
        pattern: /navigation\/menu$/,
        file: "src/frame/components/navigation/menu.js",
    },
    {
        pattern: /(side|top)\/index$/,
        file: "src/frame/components/navigation/{side,top}/index.js",
    },
    {
        pattern: /table\/stores$/,
        file: "src/frame/components/table/stores.js",
    },
    {
        pattern: /controller\.crud$/,
        file: "src/frame/crud/controller.crud.js",
    },
];

// Любая конструкция, в которой встречается строка-путь:
// import ... from "X"; export ... from "X"; require("X"); dynamic import("X")
const PATH_RE =
    /(?:from\s*|import\s*\(\s*|require\s*\(\s*)(["'])([^"']+)\1/g;

const violations = [];

function* walk(dir) {
    for (const entry of readdirSync(dir)) {
        if (entry === "node_modules") continue;
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) {
            yield* walk(full);
        } else if (/\.(js|mjs|svelte)$/.test(entry)) {
            yield full;
        }
    }
}

for (const file of walk(SRC)) {
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(PATH_RE)) {
        const source = match[2];
        for (const { pattern, file: legacy } of FORBIDDEN) {
            if (pattern.test(source)) {
                const line =
                    text.slice(0, match.index).split("\n").length;
                violations.push(
                    `${relative(ROOT, file)}:${line}: запрещён legacy-импорт '${source}' (удалённый файл ${legacy})`
                );
            }
        }
    }
}

if (violations.length) {
    console.error(
        "lint:legacy — найдены импорты удалённых legacy-файлов:\n" +
            violations.join("\n")
    );
    process.exit(1);
}
console.log("lint:legacy — OK, legacy-импорты не найдены.");