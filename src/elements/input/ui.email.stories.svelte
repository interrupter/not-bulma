<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";

    import UIEmail from "./ui.email.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIEmail",
        component: UIEmail,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ fieldname: "signup" }}
    play={async ({ canvasElement }) => {
        // input[type=email] не имеет доступной роли,
        // поэтому ищем его по id.
        const input = canvasElement.querySelector("#form-field-email-signup");
        await expect(input).toBeInTheDocument();
        await expect(input).toHaveAttribute("type", "email");
        await expect(input).toBeRequired();
    }}
/>

<Story
    name="Interaction"
    args={{ fieldname: "signup" }}
    play={async ({ canvasElement }) => {
        // onchange намеренно не передаём: компонент вызывает UICommon.onInput,
        // который удалён из common.js (см. отчёт лиду).
        const input = canvasElement.querySelector("#form-field-email-signup");
        await userEvent.type(input, "user@example.com");
        await expect(input).toHaveValue("user@example.com");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "signup",
        value: "user@example.com",
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // В режиме readonly значение выводится абзацем, без инпута.
        await expect(canvas.getByText("user@example.com")).toBeInTheDocument();
        expect(canvas.queryByRole("textbox")).not.toBeInTheDocument();
    }}
/>

<Story
    name="Disabled"
    args={{ fieldname: "signup", disabled: true }}
    play={async ({ canvasElement }) => {
        const input = canvasElement.querySelector("#form-field-email-signup");
        await expect(input).toBeDisabled();
    }}
/>
