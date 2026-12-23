<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";
    import { tick } from "svelte";
    import UIRange from "./ui.range.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIRange",
        component: UIRange,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "range",
        value: 10,
        min: 0,
        max: 100,
        step: 1,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const slider = canvas.getByRole("slider");
        await expect(slider).toHaveAttribute("min", "0");
        await expect(slider).toHaveAttribute("max", "100");
        await expect(canvas.getByText("10")).toBeInTheDocument();
    }}
/>

<Story
    name="ChangeValue"
    args={{
        fieldname: "range",
        value: 10,
        min: 0,
        max: 100,
        step: 1,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const slider = /** @type {HTMLInputElement} */ (canvas.getByRole("slider"));
        slider.value = "11";
        slider.dispatchEvent(new Event("input", { bubbles: true }));
        // Svelte applies bound-value updates to the DOM asynchronously;
        // tick() waits for the pending state changes to be reflected
        await tick();
        await expect(canvas.getByText("11")).toBeInTheDocument();
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "range",
        value: 50,
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("50")).toBeInTheDocument();
        await expect(canvas.queryByRole("slider")).not.toBeInTheDocument();
    }}
/>