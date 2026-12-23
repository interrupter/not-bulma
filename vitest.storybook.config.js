import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

// Storybook browser-тесты: стори мигрированы на defineMeta (CSF из
// @storybook/svelte-vite), прогон через addon-vitest (a11y-проверки и т.п.).
export default defineConfig({
    // Плагин svelte() здесь НЕ регистрируется: storybookTest() применяет
    // viteFinal из .storybook/main.js, где @sveltejs/vite-plugin-svelte
    // добавляется один раз (с extensions: ['.svelte']). Двойная регистрация
    // сломала бы компиляцию (.svelte-файлы компилировались бы дважды).
    test: {
        projects: [
            {
                extends: true,
                plugins: [storybookTest({ configDir: ".storybook" })],
                test: {
                    name: "storybook",
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright(),
                        screenshotFailures: false,
                        instances: [{ browser: "chromium" }],
                    },
                    // setupFiles не нужны: @storybook/addon-vitest сам применяет
                    // project annotations из .storybook/preview и зарегистрированных
                    // аддонов (включая @storybook/addon-a11y).
                },
            },
        ],
    },
});
