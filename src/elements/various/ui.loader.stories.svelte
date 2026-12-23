<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UILoader from "./ui.loader.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UILoader",
        component: UILoader,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default Not Loading"
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector(".loader-wrapper")).toBeInTheDocument();
        await expect(canvasElement.querySelector(".containerloader")).toBeNull();
    }}
/>

<Story
    name="Container Loading"
    args={{ loading: true }}
    play={async ({ canvasElement }) => {
        const loader = canvasElement.querySelector(".containerloader");
        await expect(loader).toBeInTheDocument();
        await expect(loader).toHaveClass("is-active");
        await expect(loader).toHaveClass("loader-size-40-100");
    }}
/>

<Story
    name="Page Loading"
    args={{ loading: true, size: "page" }}
    play={async ({ canvasElement }) => {
        const loader = canvasElement.querySelector(".pageloader");
        await expect(loader).toBeInTheDocument();
        await expect(loader).toHaveClass("is-active");
        await expect(canvasElement.querySelector(".containerloader")).toBeNull();
    }}
/>

<Story
    name="Hidden Size"
    args={{ loading: true, size: "hidden" }}
    play={async ({ canvasElement }) => {
        // size вне списка page/container — лоадер не рисуется
        await expect(canvasElement.querySelector(".pageloader")).toBeNull();
        await expect(canvasElement.querySelector(".containerloader")).toBeNull();
        await expect(canvasElement.querySelector(".loader-wrapper")).toBeInTheDocument();
    }}
/>

<Story
    name="Custom Class"
    args={{ loading: true, class: "my-loader-class" }}
    play={async ({ canvasElement }) => {
        const loader = canvasElement.querySelector(".containerloader");
        await expect(loader).toHaveClass("my-loader-class");
    }}
/>

<Story
    name="Children"
    play={async ({ canvasElement }) => {
        const child = canvasElement.querySelector(".child-content");
        await expect(child).toBeInTheDocument();
        await expect(child.parentElement).toHaveClass("loader-wrapper");
    }}
>
    <span class="child-content">content</span>
</Story>
