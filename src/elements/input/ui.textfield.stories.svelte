<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";
    import UITextfield from "./ui.textfield.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UITextfield",
        component: UITextfield,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "login",
        value: "",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("textbox");
        await expect(input).toHaveAttribute("type", "text");
    }}
/>

<Story
    name="Typing"
    args={{
        fieldname: "login",
        value: "",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("textbox");
        await userEvent.clear(input);
        await userEvent.type(input, "ivanov");
        await expect(input).toHaveValue("ivanov");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "login",
        value: "ivanov",
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("ivanov")).toBeInTheDocument();
        await expect(canvas.queryByRole("textbox")).not.toBeInTheDocument();
    }}
/>