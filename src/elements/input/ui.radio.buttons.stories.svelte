<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";
    import UIRadioButtons from "./ui.radio.buttons.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIRadioButtons",
        component: UIRadioButtons,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "size",
        title: "Choose size",
        value: "m",
        variants: [
            { id: "s", title: "Small", value: "s" },
            { id: "m", title: "Medium", value: "m" },
            { id: "l", title: "Large", value: "l" },
        ],
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("heading", { name: "Choose size" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Small" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Medium" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Large" })
        ).toBeInTheDocument();
        await expect(args.onchange).not.toHaveBeenCalled();
    }}
/>

<Story
    name="Click"
    args={{
        fieldname: "size",
        title: "Choose size",
        value: "m",
        variants: [
            { id: "s", title: "Small", value: "s" },
            { id: "m", title: "Medium", value: "m" },
            { id: "l", title: "Large", value: "l" },
        ],
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Large" }));
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "size",
            value: "l",
        });
    }}
/>

<Story
    name="DefaultSelect"
    args={{
        fieldname: "size",
        title: "Choose size",
        variants: [
            { id: "s", title: "Small", value: "s" },
            { id: "m", title: "Medium", value: "m" },
            { id: "l", title: "Large", value: "l" },
        ],
        onchange: fn(),
    }}
    play={async ({ args }) => {
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "size",
            value: "s",
        });
    }}
/>