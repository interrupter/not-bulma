import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { svelteVite } from "@storybook/svelte-vite/plugin";

// Storybook browser-тесты. Пока не запустятся: стори проекта в старом CSF-формате,
// а storybook 11 требует defineMeta из @storybook/svelte-vite (миграция CSF).
export default defineConfig({
    plugins: [svelteVite()],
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
                        provider: "@vitest/browser-playwright",
                        screenshotFailures: false,
                    },
                    setupFiles: [".storybook/vitest.setup.js"],
                },
            },
        ],
    },
});