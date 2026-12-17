import globals from "globals";
import storybook from "eslint-plugin-storybook";
import svelte from "eslint-plugin-svelte";
import svelteParser from "svelte-eslint-parser";
import babelParser from "@babel/eslint-parser";
import js from "@eslint/js";

// Legacy .js-дубликаты, удалённые при завершении миграции на Svelte 5.
// Импорт любого из этих путей — регрессия миграции.
const LEGACY_IMPORT_PATTERNS = [
    "**/lib.mjs",
    "**/form/form",
    "**/form/form.set",
    "**/breadcrumbs/breadcrumbs",
    "**/navigation/menu",
    "**/side/index",
    "**/top/index",
    "**/table/stores",
    "**/controller.crud",
];

export default [
    {
        ignores: [
            "**/node_modules",
            "node_modules/**/*",
            "coverage/**/*",
            "docs/**/*",
            "test/**/*",
            "storybook-static/**/*",
            "**/*.scss",
            "**/*.css",
        ],
    },
    js.configs.recommended,
    ...svelte.configs["flat/recommended"],
    ...storybook.configs["flat/recommended"],
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.mongo,
                ...globals.mocha,
                ENV: true,
            },

            parser: babelParser,
            ecmaVersion: 2022,

            parserOptions: {
                requireConfigFile: false,
                sourceType: "module",
            },
        },

        rules: {
            indent: [
                "error",
                4,
                {
                    SwitchCase: 1,
                },
            ],

            "linebreak-style": ["error", "unix"],
            semi: ["error", "always"],
            "no-useless-escape": [0],

            "no-restricted-imports": [
                "error",
                {
                    patterns: LEGACY_IMPORT_PATTERNS,
                },
            ],
        },
    },
    {
        files: ["**/*.svelte"],
        languageOptions: {
            parser: svelteParser,
            parserOptions: {
                extraFileExtensions: [".svelte"],
                sourceType: "module",
            },
        },
    },
];