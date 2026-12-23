<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIDate from "./ui.date.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIDate",
        component: UIDate,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{ fieldname: "birthday", value: "2024-01-15" }}
    play={async ({ canvasElement }) => {
        // input[type=date] не имеет доступной роли,
        // поэтому ищем его по id.
        const input = canvasElement.querySelector("#form-field-date-birthday");
        await expect(input).toBeInTheDocument();
        await expect(input).toHaveAttribute("type", "date");
        await expect(input).toHaveValue("2024-01-15");
        await expect(input).toBeRequired();
    }}
/>

<Story
    name="Readonly"
    args={{ fieldname: "birthday", value: "2024-01-15", readonly: true }}
    play={async ({ canvasElement }) => {
        // Значение выводится через <time>; отформатированный текст зависит
        // от локали и таймзоны окружения, поэтому проверяем только
        // атрибут datetime и непустоту текста.
        const time = canvasElement.querySelector("time");
        await expect(time).toBeInTheDocument();
        await expect(time).toHaveAttribute("datetime", "2024-01-15");
        await expect(time).toHaveTextContent(/\S/);
    }}
/>

<Story
    name="Disabled"
    args={{ fieldname: "birthday", value: "2024-01-15", disabled: true }}
    play={async ({ canvasElement }) => {
        const input = canvasElement.querySelector("#form-field-date-birthday");
        await expect(input).toBeDisabled();
    }}
/>
