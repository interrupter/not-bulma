<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIContainer from "./ui.container.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UIContainer",
        component: UIContainer,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Inside container</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("container");
        await expect(canvas.getByText("Inside container")).toBeInTheDocument();
    }}
/>

<Story
    name="Fluid"
    args={{ children: content, fluid: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("is-fluid");
    }}
/>

<Story
    name="Max desktop with id"
    args={{ children: content, maxDesktop: true, id: "main-container" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const container = canvas.getByRole("button");
        await expect(container).toHaveClass("is-max-desktop");
        await expect(container).toHaveAttribute("id", "main-container");
    }}
/>
