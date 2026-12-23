<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UILabel from "./ui.label.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UILabel",
        component: UILabel,
        tags: ["autodocs"],
    });

    const content = createRawSnippet(() => ({
        render: () => `<span>Custom content</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ label: "Email" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const label = canvas.getByText("Email");
        await expect(label).toBeInTheDocument();
        expect(label.tagName).toBe("LABEL");
        await expect(label).toHaveClass("label");
    }}
/>

<Story
    name="With for"
    args={{ label: "Email", for: "email-input" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const label = canvas.getByText("Email");
        await expect(label).toHaveAttribute("for", "email-input");
    }}
/>

<Story
    name="With children"
    args={{ children: content }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // При children текст лежит во вложенном span,
        // сам label проверяем через closest.
        const span = canvas.getByText("Custom content");
        await expect(span).toBeInTheDocument();
        await expect(span.closest("label")).toHaveClass("label");
    }}
/>
