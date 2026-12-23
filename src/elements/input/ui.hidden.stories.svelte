<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIHidden from "./ui.hidden.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIHidden",
        component: UIHidden,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ fieldname: "token", value: "secret-token" }}
    play={async ({ canvasElement }) => {
        // input[type=hidden] не попадает в дерево доступности,
        // поэтому проверяем атрибуты напрямую.
        const input = canvasElement.querySelector("#form-field-hidden-token");
        await expect(input).toBeInTheDocument();
        await expect(input).toHaveAttribute("type", "hidden");
        await expect(input).toHaveAttribute("name", "token");
        await expect(input).toHaveValue("secret-token");
        // jest-dom toBeRequired не поддерживает type=hidden (см.
        // UNSUPPORTED_INPUT_TYPES), поэтому проверяем атрибут напрямую.
        await expect(input).toHaveAttribute("required", "");
    }}
/>
