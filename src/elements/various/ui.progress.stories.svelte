<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIProgress from "./ui.progress.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIProgress",
        component: UIProgress,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ value: 50 }}
    play={async ({ canvasElement }) => {
        const progress = canvasElement.querySelector("progress");
        await expect(progress).toBeInTheDocument();
        await expect(progress).toHaveTextContent("50%");
        await expect(progress.value).toBe(50);
        await expect(progress.max).toBe(100);
        await expect(progress).toHaveClass("progress");
    }}
/>

<Story
    name="Custom Max"
    args={{ value: 3, max: 4 }}
    play={async ({ canvasElement }) => {
        const progress = canvasElement.querySelector("progress");
        await expect(progress).toHaveTextContent("3%");
        await expect(progress.value).toBe(3);
        await expect(progress.max).toBe(4);
    }}
/>

<Story
    name="Color"
    args={{ value: 25, color: "primary" }}
    play={async ({ canvasElement }) => {
        const progress = canvasElement.querySelector("progress");
        await expect(progress).toHaveClass("is-primary");
    }}
/>

<Story
    name="Size"
    args={{ value: 25, size: "small" }}
    play={async ({ canvasElement }) => {
        const progress = canvasElement.querySelector("progress");
        await expect(progress).toHaveClass("is-small");
    }}
/>

<Story
    name="Custom Classes"
    args={{ value: 25, classes: "my-progress" }}
    play={async ({ canvasElement }) => {
        const progress = canvasElement.querySelector("progress");
        await expect(progress).toHaveClass("my-progress");
    }}
/>

<Story
    name="Zero Value"
    args={{ value: 0 }}
    play={async ({ canvasElement }) => {
        const progress = canvasElement.querySelector("progress");
        await expect(progress).toHaveTextContent("0%");
        await expect(progress.value).toBe(0);
    }}
/>
