<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UILevel from "./ui.level.svelte";

    const { Story } = defineMeta({
        title: "Elements/Layout/UILevel",
        component: UILevel,
        tags: ["autodocs"],
    });

    const left = createRawSnippet(() => ({
        render: () => `<span>Left side</span>`,
    }));

    const right = createRawSnippet(() => ({
        render: () => `<span>Right side</span>`,
    }));
</script>

<Story
    name="Default"
    args={{ left, right }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("navigation")).toBeInTheDocument();
        await expect(canvas.getByText("Left side")).toBeInTheDocument();
        await expect(canvas.getByText("Right side")).toBeInTheDocument();
        const levelLeft = canvasElement.querySelector(".level-left");
        const levelRight = canvasElement.querySelector(".level-right");
        await expect(levelLeft?.textContent).toContain("Left side");
        await expect(levelRight?.textContent).toContain("Right side");
    }}
/>

<Story
    name="Left only"
    args={{ left }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Left side")).toBeInTheDocument();
        const levelRight = canvasElement.querySelector(".level-right");
        await expect(levelRight?.textContent?.trim()).toBe("");
    }}
/>
