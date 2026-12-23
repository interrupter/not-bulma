<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";
    import UITelephone from "./ui.telephone.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UITelephone",
        component: UITelephone,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "phone",
        value: "",
        placeholder: "+7 987 654-32-10",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("textbox");
        await expect(input).toHaveAttribute("type", "tel");
        await expect(input).toHaveAttribute("placeholder", "+7 987 654-32-10");
    }}
/>

<Story
    name="Typing"
    args={{
        fieldname: "phone",
        value: "",
        placeholder: "+7 987 654-32-10",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("textbox");
        await userEvent.clear(input);
        await userEvent.type(input, "9876543210");
        await expect(input).toHaveValue("9876543210");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "phone",
        value: "+7 999 123-45-67",
        placeholder: "+7 987 654-32-10",
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("+7 999 123-45-67")).toBeInTheDocument();
        await expect(canvas.queryByRole("textbox")).not.toBeInTheDocument();
    }}
/>