<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UITitle from "./ui.title.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UITitle",
        component: UITitle,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ title: "my.title" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { level: 1, name: "my.title" });
        await expect(heading).toHaveClass("title");
        await expect(heading).toHaveClass("is-1");
    }}
/>

<Story
    name="Size 2"
    args={{ title: "my.title", size: 2 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { level: 2, name: "my.title" });
        await expect(heading).toHaveClass("is-2");
    }}
/>

<Story
    name="With Subtitle"
    args={{ title: "my.title", subtitle: "my.subtitle" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("heading", { level: 1, name: "my.title" })
        ).toBeInTheDocument();
        // size=1 → subsize по умолчанию size+1 = 2
        await expect(
            canvas.getByRole("heading", { level: 2, name: "my.subtitle" })
        ).toHaveClass("subtitle");
    }}
/>

<Story
    name="Custom Subsize"
    args={{ title: "my.title", subtitle: "my.subtitle", subsize: 4 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { level: 4, name: "my.subtitle" });
        await expect(heading).toHaveClass("subtitle");
        await expect(heading).toHaveClass("is-4");
    }}
/>

<Story
    name="Spaced"
    args={{ title: "my.title", spaced: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { name: "my.title" });
        await expect(heading).toHaveClass("is-spaced");
    }}
/>

<Story
    name="Centered"
    args={{ title: "my.title", align: "center" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { name: "my.title" });
        await expect(heading).toHaveAttribute("style", "text-align: center;");
    }}
/>

<Story
    name="Custom Id"
    args={{ title: "my.title", id: "my-title" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { name: "my.title" });
        await expect(heading).toHaveAttribute("id", "my-title");
    }}
/>

<Story
    name="No Title"
    args={{ title: "" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.queryByRole("heading")).toBeNull();
    }}
/>
