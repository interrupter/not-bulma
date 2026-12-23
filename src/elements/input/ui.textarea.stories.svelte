<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";
    import UITextarea from "./ui.textarea.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UITextarea",
        component: UITextarea,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "comment",
        value: "",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const textarea = canvas.getByRole("textbox");
        await expect(textarea).toHaveAttribute("rows", "10");
    }}
/>

<Story
    name="Typing"
    args={{
        fieldname: "comment",
        value: "",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const textarea = canvas.getByRole("textbox");
        await userEvent.type(textarea, "Hello world");
        await expect(textarea).toHaveValue("Hello world");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "comment",
        value: "Read only text",
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Read only text")).toBeInTheDocument();
        await expect(canvas.queryByRole("textbox")).not.toBeInTheDocument();
    }}
/>