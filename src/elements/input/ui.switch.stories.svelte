<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";
    import UISwitch from "./ui.switch.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UISwitch",
        component: UISwitch,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "notify",
        label: "notify",
        value: false,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const checkbox = canvas.getByRole("checkbox", { name: "notify" });
        await expect(checkbox).not.toBeChecked();
    }}
/>

<Story
    name="Toggle"
    args={{
        fieldname: "notify",
        label: "notify",
        value: false,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("checkbox", { name: "notify" }));
        await expect(
            canvas.getByRole("checkbox", { name: "notify" })
        ).toBeChecked();
    }}
/>

<Story
    name="HideLabel"
    args={{
        fieldname: "notify",
        hideLabel: true,
        value: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("checkbox")).toBeChecked();
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "notify",
        label: "notify",
        value: true,
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("notify")).toBeInTheDocument();
        await expect(canvas.queryByRole("checkbox")).not.toBeInTheDocument();
    }}
/>