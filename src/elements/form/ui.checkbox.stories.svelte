<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UICheckbox from "./ui.checkbox.svelte";

    const { Story } = defineMeta({
        title: "Elements/Forms/UICheckbox",
        component: UICheckbox,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Checkbox"
    args={{ fieldname: "agree", label: "Agree" }}
/>

<Story
    name="Toggle"
    args={{ fieldname: "agree", label: "Agree", onchange: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const checkbox = canvas.getByRole("checkbox", { name: "Agree" });
        await expect(checkbox).not.toBeChecked();
        await userEvent.click(checkbox);
        await expect(checkbox).toBeChecked();
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "agree",
            value: true,
        });
    }}
/>

<Story
    name="Checked"
    args={{ fieldname: "agree", label: "Agree", value: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("checkbox", { name: "Agree" }),
        ).toBeChecked();
    }}
/>

<Story
    name="Disabled"
    args={{
        fieldname: "agree",
        label: "Agree",
        disabled: true,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const checkbox = canvas.getByRole("checkbox", { name: "Agree" });
        await expect(checkbox).toBeDisabled();
        await userEvent.click(checkbox);
        await expect(checkbox).not.toBeChecked();
        await expect(args.onchange).not.toHaveBeenCalled();
    }}
/>
