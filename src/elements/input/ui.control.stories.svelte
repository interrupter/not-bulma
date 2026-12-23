<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIControl from "./ui.control.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIControl",
        component: UIControl,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Control content</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // Корень компонента — <p> без семантической роли,
        // поэтому ищем его по классу.
        const control = canvasElement.querySelector(".control");
        await expect(control).toBeInTheDocument();
        await expect(canvas.getByText("Control content")).toBeInTheDocument();
    }}
/>

<Story
    name="Icons"
    args={{ children: content, hasIconsLeft: true, hasIconsRight: true }}
    play={async ({ canvasElement }) => {
        const control = canvasElement.querySelector(".control");
        await expect(control).toHaveClass("has-icons-left");
        await expect(control).toHaveClass("has-icons-right");
    }}
/>
