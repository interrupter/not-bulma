import { defineConfig } from "vitest/config";

// Юнит-тесты (node): DTO и поведение селекторов из каталога test/.
// Storybook-проект вынесен в vitest.storybook.config.js: его индексация
// требует мигрированных CSF-стори (defineMeta) и блокировала запуск юнит-тестов.
export default defineConfig({
    test: {
        name: "unit",
        environment: "node",
        include: ["test/**/*.mjs"],
    },
});