<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIErrorsList from "./ui.errors.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIErrorsList",
        component: UIErrorsList,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Empty"
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector("#errors-list")).toBeNull();
    }}
/>

<Story
    name="Errors Hidden"
    args={{ errors: ["error.one", "error.two"] }}
    play={async ({ canvasElement }) => {
        const list = canvasElement.querySelector("#errors-list");
        await expect(list).toBeInTheDocument();
        await expect(list).toHaveClass("help");
        // show=false → один невидимый placeholder, отдельных span нет
        await expect(list.querySelectorAll("span")).toHaveLength(0);
        await expect(list.textContent).toContain("\u00A0");
    }}
/>

<Story
    name="Errors Shown"
    args={{ errors: ["error.one", "error.two"], show: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const list = canvasElement.querySelector("#errors-list");
        await expect(list).toBeInTheDocument();
        const spans = list.querySelectorAll("span");
        await expect(spans).toHaveLength(2);
        await expect(canvas.getByText("error.one")).toBeInTheDocument();
        await expect(canvas.getByText("error.two")).toBeInTheDocument();
    }}
/>

<Story
    name="Custom Classes"
    args={{ errors: ["error.one"], show: true, classes: "mt-2" }}
    play={async ({ canvasElement }) => {
        const list = canvasElement.querySelector("#errors-list");
        await expect(list).toHaveClass("mt-2");
    }}
/>

<Story
    name="Custom Id"
    args={{ errors: ["error.one"], show: true, id: "custom-errors" }}
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector("#custom-errors")).toBeInTheDocument();
        await expect(canvasElement.querySelector("#errors-list")).toBeNull();
    }}
/>

<Story
    name="Errors Not An Array"
    args={{ errors: "oops", show: true }}
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector("#errors-list")).toBeNull();
    }}
/>
