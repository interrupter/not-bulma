<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";

    import UIColumn from "./ui.column.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UIColumn",
        component: UIColumn,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Column content</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("column");
        await expect(canvas.getByText("Column content")).toBeInTheDocument();
    }}
/>

<Story
    name="Narrow"
    args={{ children: content, narrow: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("is-narrow");
    }}
/>

<Story
    name="Click bubbles to parents"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const bubbled = [];
        const listener = (event) => {
            if (!event.isTrusted) bubbled.push(event);
        };
        canvasElement.addEventListener("click", listener);
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button"));
        canvasElement.removeEventListener("click", listener);
        await expect(bubbled).toHaveLength(1);
    }}
/>
