<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIBooleanLabeled from "./ui.boolean.labeled.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIBooleanLabeled",
        component: UIBooleanLabeled,
        tags: ["autodocs"],
    });
</script>

<Story
    name="True"
    args={{ value: true, label: "my.label" }}
    play={async ({ canvasElement }) => {
        const label = canvasElement.querySelector(".label");
        await expect(label).toBeInTheDocument();
        await expect(label.textContent).toContain("my.label:");
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveTextContent("not-node:booleans_true");
        await expect(tag).toHaveClass("is-success");
    }}
/>

<Story
    name="False"
    args={{ value: false, label: "my.label" }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveTextContent("not-node:booleans_false");
        await expect(tag).toHaveClass("is-danger");
    }}
/>

<Story
    name="Inverted"
    args={{ value: true, label: "my.label", inverted: true }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveTextContent("not-node:booleans_true");
        await expect(tag).toHaveClass("is-danger");
    }}
/>
