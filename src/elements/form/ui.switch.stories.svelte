<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UISwitch from "./ui.switch.svelte";

    const { Story } = defineMeta({
        title: "Elements/Forms/UISwitch",
        component: UISwitch,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Switch"
    args={{ fieldname: "notifications", label: "Enable notifications" }}
/>

<Story
    name="Toggle"
    args={{
        fieldname: "notifications",
        label: "Enable notifications",
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("checkbox", {
            name: "Enable notifications",
        });
        await userEvent.click(input);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "notifications",
            value: true,
        });
    }}
/>

<Story
    name="Checked"
    args={{
        fieldname: "notifications",
        label: "Enable notifications",
        value: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("checkbox", { name: "Enable notifications" }),
        ).toBeChecked();
    }}
/>
