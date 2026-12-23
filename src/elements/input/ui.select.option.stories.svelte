<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";
    import UISelectOption from "./ui.select.option.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UISelectOption",
        component: UISelectOption,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        value: "42",
        title: "test.option.amount",
        selected: false,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // LOCALE is a Proxy: an unknown key renders the key itself,
        // so in tests the option text equals the title prop
        const option = canvas.getByText("test.option.amount");
        await expect(option).toHaveAttribute("value", "42");
        await expect(option).not.toHaveAttribute("selected");
    }}
/>

<Story
    name="Selected"
    args={{
        value: "7",
        title: "test.option.selected",
        selected: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const option = canvas.getByText("test.option.selected");
        await expect(option).toHaveAttribute("value", "7");
        await expect(option).toHaveAttribute("selected");
    }}
/>