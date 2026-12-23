<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIFooter from "./ui.footer.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UIFooter",
        component: UIFooter,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Footer content</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const footer = canvasElement.querySelector("footer");
        await expect(footer).toBeInTheDocument();
        await expect(footer?.textContent).toContain("Footer content");
    }}
/>

<Story
    name="With id and classes"
    args={{
        children: content,
        id: "page-footer",
        classes: "has-background-dark",
    }}
    play={async ({ canvasElement }) => {
        const footer = canvasElement.querySelector("footer");
        await expect(footer).toBeInTheDocument();
        await expect(footer).toHaveAttribute("id", "page-footer");
        await expect(footer).toHaveClass("has-background-dark");
    }}
/>
