<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIImages from "./ui.images.svelte";

    const { Story } = defineMeta({
        title: "Elements/Image/UIImages",
        component: UIImages,
        tags: ["autodocs"],
    });

    const SRC =
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
    const SRC_ALT =
        "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    const VALUES = [
        { src: SRC, title: "First" },
        { src: SRC_ALT, title: "Second" },
    ];
</script>

<Story
    name="Default renders every image"
    args={{ values: VALUES }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getAllByRole("img")).toHaveLength(2);
        await expect(canvas.getByRole("img", { name: "First" })).toBeInTheDocument();
        await expect(canvas.getByRole("img", { name: "Second" })).toBeInTheDocument();
    }}
/>

<Story
    name="Click first image"
    args={{ values: VALUES, onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const figures = canvas.getAllByRole("button");
        await userEvent.click(figures[0]);
        await expect(args.onclick).toHaveBeenCalledTimes(1);
    }}
/>

<Story
    name="Empty values"
    args={{ values: [] }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.queryAllByRole("img")).toHaveLength(0);
    }}
/>
