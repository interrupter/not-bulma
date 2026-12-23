<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UILinks from "./ui.links.svelte";

    const { Story } = defineMeta({
        title: "Elements/Link/UILinks",
        component: UILinks,
        tags: ["autodocs"],
    });

    const VALUES = [
        { title: "One", href: "#one" },
        { title: "Two", href: "#two" },
    ];
</script>

<Story
    name="Joined by default"
    args={{ values: VALUES }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getAllByRole("link")).toHaveLength(2);
        await expect(canvas.getByRole("link", { name: "One" })).toBeInTheDocument();
        await expect(canvas.getByRole("link", { name: "Two" })).toBeInTheDocument();
        const group = canvasElement.querySelector(".field.has-addons");
        await expect(group).toBeInTheDocument();
        await expect(group?.querySelector(".control")).toBeInTheDocument();
    }}
/>

<Story
    name="Buttons layout when not joined"
    args={{ values: VALUES, joined: false }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getAllByRole("link")).toHaveLength(2);
        await expect(canvasElement.querySelector(".buttons")).toBeInTheDocument();
        await expect(
            canvasElement.querySelector(".field.has-addons"),
        ).not.toBeInTheDocument();
    }}
/>

<Story
    name="Centered"
    args={{ values: VALUES, centered: true }}
    play={async ({ canvasElement }) => {
        await expect(
            canvasElement.querySelector(".field.has-addons.is-centered"),
        ).toBeInTheDocument();
    }}
/>
