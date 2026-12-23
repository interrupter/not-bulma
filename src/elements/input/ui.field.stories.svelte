<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIField from "./ui.field.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIField",
        component: UIField,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Field content</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // Корень компонента — <div> без семантической роли,
        // поэтому ищем его по классу.
        const field = canvasElement.querySelector("div.field");
        await expect(field).toBeInTheDocument();
        await expect(canvas.getByText("Field content")).toBeInTheDocument();
    }}
/>

<Story
    name="Modifiers"
    args={{ children: content, grouped: true, addons: true, multiline: true }}
    play={async ({ canvasElement }) => {
        const field = canvasElement.querySelector("div.field");
        await expect(field).toHaveClass("is-grouped");
        await expect(field).toHaveClass("has-addons");
        await expect(field).toHaveClass("is-multiline");
    }}
/>
