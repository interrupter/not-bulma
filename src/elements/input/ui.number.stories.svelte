<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";
    import UINumber from "./ui.number.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UINumber",
        component: UINumber,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "amount",
        value: 0,
        placeholder: "0.0",
        min: 0,
        max: 100,
        step: 1,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("spinbutton");
        await expect(input).toHaveAttribute("type", "number");
        await expect(input).toHaveAttribute("min", "0");
        await expect(input).toHaveAttribute("max", "100");
        await expect(input).toHaveAttribute("step", "1");
    }}
/>

<Story
    name="Typing"
    args={{
        fieldname: "amount",
        value: 0,
        placeholder: "0.0",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("spinbutton");
        await userEvent.clear(input);
        await userEvent.type(input, "42");
        // jest-dom's toHaveValue reads number inputs via Number(element.value),
        // so the expected value must be a number, not a string
        await expect(input).toHaveValue(42);
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "amount",
        value: 42,
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("42")).toBeInTheDocument();
        await expect(canvas.queryByRole("spinbutton")).not.toBeInTheDocument();
    }}
/>