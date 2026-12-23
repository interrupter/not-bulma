<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIImage from "./ui.image.svelte";

    const { Story } = defineMeta({
        title: "Elements/Image/UIImage",
        component: UIImage,
        tags: ["autodocs"],
    });

    const SRC =
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
</script>

<Story
    name="Default"
    args={{ src: SRC, title: "Logo" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("img", { name: "Logo" })).toBeInTheDocument();
        const figure = canvas.getByRole("button");
        await expect(figure).toHaveClass("image");
        await expect(figure).toHaveClass("is-64x64");
        await expect(figure).toHaveClass("is-contained");
        await expect(figure).toHaveClass("is-covered");
    }}
/>

<Story
    name="Custom size"
    args={{ src: SRC, title: "Logo", size: 128 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const figure = canvas.getByRole("button");
        await expect(figure).toHaveClass("is-128x128");
        await expect(figure).not.toHaveClass("is-64x64");
    }}
/>

<Story
    name="Not contained nor covered"
    args={{ src: SRC, title: "Logo", contained: false, covered: false }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const figure = canvas.getByRole("button");
        await expect(figure).not.toHaveClass("is-contained");
        await expect(figure).not.toHaveClass("is-covered");
    }}
/>

<Story
    name="Wrapped in link when srcFull"
    args={{
        srcFull: "https://example.com/full.png",
        src: SRC,
        title: "Logo",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const link = canvas.getByRole("link");
        await expect(link).toHaveAttribute("href", "https://example.com/full.png");
        await expect(canvas.getByRole("img", { name: "Logo" })).toBeInTheDocument();
        await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    }}
/>

<Story
    name="Click"
    args={{ src: SRC, title: "Logo", onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button"));
        await expect(args.onclick).toHaveBeenCalled();
    }}
/>
