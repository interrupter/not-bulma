import { svelte } from "@sveltejs/vite-plugin-svelte";

/** @type { import('@storybook/svelte-vite').StorybookConfig } */
const config = {
    staticDirs: [{ from: "../examples/dist/assets", to: "/assets" }],
    stories: [
        "../src/**/*.mdx",
        "../src/**/*.stories.@(js|ts|svelte)",
        "../src/elements/**/*.stories.@(js|ts|svelte)",
        "../src/elements/**/**/*.stories.@(js|ts|svelte)",
        "../src/elements/**/**/**/*.stories.@(js|ts|svelte)",
    ],
    addons: [
        "@chromatic-com/storybook",
        "@storybook/addon-docs",
        "@storybook/addon-a11y",
        "@storybook/addon-vitest",
    ],
    framework: {
        name: "@storybook/svelte-vite",
        options: { legacyTemplate: false },
    },
    viteFinal: async (config) => {
        // @storybook/svelte-vite НЕ регистрирует @sveltejs/vite-plugin-svelte сам —
        // это должен сделать проект. extensions переопределяются инлайном (как в
        // vite.config.js), потому что svelte.config.js указывает ".svelte.js":
        // с этим расширением компонентный компилятор пробует компилировать
        // рантайм-модули .svelte.js (например createReactiveProps.svelte.js из
        // @storybook/svelte) как Svelte-компоненты и падает с "Expected token }".
        // С extensions: ['.svelte'] файлы .svelte.js уходят в компилятор модулей
        // (compileModule), у которого свои infix/extension-настройки.
        // При сборке билдер подгружает vite.config.js проекта, где svelte() уже
        // зарегистрирован — поэтому сначала убираем все существующие инстансы
        // плагина, чтобы не компилировать .svelte-файлы дважды.
        const existing = await Promise.all(config.plugins ?? []);
        const flattened = existing.flatMap((plugin) =>
            Array.isArray(plugin) ? plugin : [plugin],
        );
        const withoutSvelte = flattened.filter(
            (plugin) =>
                !(
                    plugin &&
                    typeof plugin === "object" &&
                    typeof plugin.name === "string" &&
                    plugin.name.startsWith("vite-plugin-svelte")
                ),
        );
        config.plugins = [
            ...svelte({ extensions: [".svelte"] }),
            ...withoutSvelte,
        ];
        return config;
    },
};
export default config;
