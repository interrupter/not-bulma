<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIAutocomplete from "./ui.autocomplete.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIAutocomplete",
        component: UIAutocomplete,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ fieldname: "city", placeholder: "Pick item" }}
    play={async ({ canvasElement }) => {
        // Разметка приходит из simple-svelte-autocomplete, без label,
        // поэтому ищем инпут по тегу.
        const input = canvasElement.querySelector("input");
        await expect(input).toBeInTheDocument();
        await expect(input).toHaveAttribute("placeholder", "Pick item");
    }}
/>

<Story
    name="Readonly"
    args={{ fieldname: "city", value: { title: "Chosen" }, readonly: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // В режиме readonly выбранное значение отображается текстом.
        await expect(canvas.getByText("Chosen")).toBeInTheDocument();
        expect(canvasElement.querySelector("input")).not.toBeInTheDocument();
    }}
/>

<Story
    name="Disabled"
    args={{ fieldname: "city", value: { title: "Chosen" }, disabled: true }}
    play={async ({ canvasElement }) => {
        // В режиме disabled компонент рендерит внутреннее текстовое поле
        // с выбранным значением (сам инпут не блокируется).
        const input = canvasElement.querySelector("input");
        await expect(input).toHaveValue("Chosen");
    }}
/>
