<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIColor from "./ui.color.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIColor",
        component: UIColor,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ fieldname: "favcolor", value: "#ff0000" }}
    play={async ({ canvasElement }) => {
        // input[type=color] не имеет доступной роли,
        // поэтому ищем его по id.
        const input = canvasElement.querySelector("#form-field-color-favcolor");
        await expect(input).toBeInTheDocument();
        await expect(input).toHaveAttribute("type", "color");
        await expect(input).toHaveValue("#ff0000");
        // jest-dom toBeRequired не поддерживает type=color (см.
        // UNSUPPORTED_INPUT_TYPES), поэтому проверяем атрибут напрямую.
        await expect(input).toHaveAttribute("required", "");
    }}
/>

<Story
    name="Readonly"
    args={{ fieldname: "favcolor", value: "#ff0000", readonly: true }}
    play={async ({ canvasElement }) => {
        const input = canvasElement.querySelector("#form-field-color-favcolor");
        await expect(input).toHaveAttribute("readonly");
    }}
/>

<Story
    name="Disabled"
    args={{ fieldname: "favcolor", value: "#ff0000", disabled: true }}
    play={async ({ canvasElement }) => {
        const input = canvasElement.querySelector("#form-field-color-favcolor");
        await expect(input).toBeDisabled();
    }}
/>
