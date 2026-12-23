<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UISection from "./ui.section.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UISection",
        component: UISection,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Section content</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("section");
        await expect(canvas.getByText("Section content")).toBeInTheDocument();
    }}
/>

<Story
    name="Medium size"
    args={{ children: content, size: "medium" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveClass("is-medium");
    }}
/>

<Story
    name="With id"
    args={{ children: content, id: "about-section" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button")).toHaveAttribute(
            "id",
            "about-section",
        );
    }}
/>
