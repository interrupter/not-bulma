<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIColumns from "./ui.columns.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UIColumns",
        component: UIColumns,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () =>
            `<div class="columns-content"><div class="column">First</div><div class="column">Second</div></div>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("columns");
        await expect(canvas.getByText("First")).toBeInTheDocument();
        await expect(canvas.getByText("Second")).toBeInTheDocument();
    }}
/>

<Story
    name="Extra classes"
    args={{ children: content, classes: "is-mobile" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("is-mobile");
    }}
/>
