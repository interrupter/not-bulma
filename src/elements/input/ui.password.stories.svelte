<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";
    import UIPassword from "./ui.password.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIPassword",
        component: UIPassword,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "secret",
        value: "",
        placeholder: "Enter password",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByPlaceholderText("Enter password");
        await expect(input).toHaveAttribute("type", "password");
    }}
/>

<Story
    name="Typing"
    args={{
        fieldname: "secret",
        value: "",
        placeholder: "Enter password",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByPlaceholderText("Enter password");
        await userEvent.type(input, "hunter2");
        await expect(input).toHaveValue("hunter2");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "secret",
        value: "abc123",
        placeholder: "Enter password",
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByPlaceholderText("Enter password");
        await expect(input).toHaveAttribute("type", "password");
        await expect(input).toHaveAttribute("readonly", "");
    }}
/>