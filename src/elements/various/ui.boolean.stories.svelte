<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIBoolean from "./ui.boolean.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIBoolean",
        component: UIBoolean,
        tags: ["autodocs"],
    });
</script>

<Story
    name="True"
    args={{ value: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("not-node:booleans_true");
        await expect(tag).toHaveClass("tag");
        await expect(tag).toHaveClass("is-success");
    }}
/>

<Story
    name="False"
    args={{ value: false }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("not-node:booleans_false");
        await expect(tag).toHaveClass("tag");
        await expect(tag).toHaveClass("is-danger");
    }}
/>

<Story
    name="Inverted True"
    args={{ value: true, inverted: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("not-node:booleans_true");
        await expect(tag).toHaveClass("is-danger");
    }}
/>

<Story
    name="Inverted False"
    args={{ value: false, inverted: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("not-node:booleans_false");
        await expect(tag).toHaveClass("is-success");
    }}
/>

<Story
    name="Custom Labels"
    args={{ value: true, LC_TRUE: "custom-true", LC_FALSE: "custom-false" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("custom-true")).toBeInTheDocument();
        await expect(canvas.queryByText("custom-false")).toBeNull();
    }}
/>
