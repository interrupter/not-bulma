<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UILevelItem from "./ui.level.item.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UILevelItem",
        component: UILevelItem,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Item content</span>`,
    }));
</script>

<Story
    name="Default renders div"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const item = canvasElement.querySelector("div");
        await expect(item).toBeInTheDocument();
        await expect(item?.textContent).toContain("Item content");
    }}
/>

<Story
    name="Custom tag"
    args={{ tag: "p", children: content }}
    play={async ({ canvasElement }) => {
        const item = canvasElement.querySelector("p");
        await expect(item).toBeInTheDocument();
        await expect(item?.textContent).toContain("Item content");
    }}
/>
