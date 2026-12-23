<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIButtons from "./ui.buttons.svelte";

    const { Story } = defineMeta({
        title: "Elements/Buttons/UIButtons",
        component: UIButtons,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Buttons Group"
    args={{
        values: [
            { title: "One", value: "one" },
            { title: "Two", value: "two" },
            { title: "Three", value: "three" },
        ],
    }}
/>

<Story
    name="Click"
    args={{
        values: [
            { title: "One", value: "one" },
            { title: "Two", value: "two" },
        ],
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Two" }));
        await expect(args.onclick).toHaveBeenCalledWith({
            event: expect.anything(),
            value: "two",
        });
    }}
/>

<Story
    name="Disabled Item"
    args={{
        values: [
            { title: "Enabled", value: "enabled" },
            { title: "Disabled", value: "disabled", disabled: true },
        ],
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("button", { name: "Disabled" }),
        ).toBeDisabled();
        await userEvent.click(
            canvas.getByRole("button", { name: "Disabled" }),
        );
        await expect(args.onclick).not.toHaveBeenCalled();
        await userEvent.click(
            canvas.getByRole("button", { name: "Enabled" }),
        );
        await expect(args.onclick).toHaveBeenCalledWith({
            event: expect.anything(),
            value: "enabled",
        });
    }}
/>
