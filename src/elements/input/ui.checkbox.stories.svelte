<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, within } from "storybook/test";

    import UICheckbox from "./ui.checkbox.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UICheckbox",
        component: UICheckbox,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ fieldname: "agree", label: "Terms", value: false }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // label обёрнут вокруг инпута, имя берётся из текста label.
        await expect(
            canvas.getByRole("checkbox", { name: /terms/i })
        ).toBeInTheDocument();
    }}
/>

<Story
    name="Interaction"
    args={{ fieldname: "agree", label: "Terms", value: false }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const checkbox = canvas.getByRole("checkbox", { name: /terms/i });
        // onchange намеренно не передаём: компонент вызывает UICommon.onInput,
        // который удалён из common.js (см. отчёт лиду).
        await userEvent.click(checkbox);
        await expect(checkbox).toBeChecked();
        await userEvent.click(checkbox);
        await expect(checkbox).not.toBeChecked();
    }}
/>

<Story
    name="Readonly"
    args={{ fieldname: "agree", label: "Terms", value: true, readonly: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // В режиме readonly значение показывается тегом с текстом label.
        const tag = canvas.getByText("Terms");
        await expect(tag).toHaveClass("tag");
        expect(canvas.queryByRole("checkbox")).not.toBeInTheDocument();
    }}
/>

<Story
    name="Disabled"
    args={{ fieldname: "agree", label: "Terms", disabled: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("checkbox", { name: /terms/i })
        ).toBeDisabled();
    }}
/>
