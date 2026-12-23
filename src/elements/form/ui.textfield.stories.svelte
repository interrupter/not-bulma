<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UITextfield from "./ui.textfield.svelte";

    const { Story } = defineMeta({
        title: "Elements/Forms/UITextfield",
        component: UITextfield,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Textfield"
    args={{ fieldname: "email", placeholder: "Enter email" }}
/>

<Story
    name="Typing"
    args={{ fieldname: "email", placeholder: "Enter email", onchange: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("textbox");
        await userEvent.type(input, "hello");
        await expect(input).toHaveValue("hello");
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "email",
            value: "hello",
        });
    }}
/>

<Story
    name="Disabled"
    args={{
        fieldname: "email",
        placeholder: "Enter email",
        disabled: true,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("textbox")).toBeDisabled();
        await expect(args.onchange).not.toHaveBeenCalled();
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "email",
        value: "Read only value",
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // В режиме readonly значение рендерится как обычный текст
        // вместо поля ввода
        await expect(canvas.getByText("Read only value")).toBeInTheDocument();
        await expect(canvas.queryByRole("textbox")).not.toBeInTheDocument();
    }}
/>
