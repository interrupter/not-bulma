<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UILink from "./ui.link.svelte";

    const { Story } = defineMeta({
        title: "Elements/Link/UILink",
        component: UILink,
        tags: ["autodocs"],
    });

    const customContent = createRawSnippet(() => ({
        render: () => `<span>Custom link</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ title: "Save", href: "/save" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const link = canvas.getByRole("link", { name: "Save" });
        await expect(link).toHaveClass("button");
        await expect(link).toHaveAttribute("href", "/save");
        await expect(link).toHaveAttribute("target", "_blank");
    }}
/>

<Story
    name="Modifiers"
    args={{
        title: "Save",
        href: "#",
        outlined: true,
        rounded: true,
        color: "primary",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const link = canvas.getByRole("link", { name: "Save" });
        await expect(link).toHaveClass("is-outlined");
        await expect(link).toHaveClass("is-rounded");
        await expect(link).toHaveClass("is-primary");
    }}
/>

<Story
    name="With icon"
    args={{ title: "Save", href: "#", icon: "check" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("link", { name: "Save" })).toBeInTheDocument();
        const icon = canvasElement.querySelector(".icon i");
        await expect(icon).toBeInTheDocument();
        await expect(icon).toHaveClass("fa-check");
    }}
/>

<Story
    name="Click calls action"
    args={{ title: "Save", href: "#", target: "_self", action: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("link", { name: "Save" }));
        await expect(args.action).toHaveBeenCalledTimes(1);
    }}
/>

<Story
    name="With children"
    args={{ href: "#", target: "_self", children: customContent }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("link", { name: "Custom link" }),
        ).toBeInTheDocument();
    }}
/>
