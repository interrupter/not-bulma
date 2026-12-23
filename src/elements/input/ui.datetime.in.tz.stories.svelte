<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UIDatetimeInTZ from "./ui.datetime.in.tz.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UIDatetimeInTZ",
        component: UIDatetimeInTZ,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{
        fieldname: "meeting",
        value: "2024-01-15T10:30Z",
        timezoneOffset: 0,
    }}
    play={async ({ canvasElement }) => {
        // Инпут рендерится только после onMount, который сдвигает значение
        // в целевой таймзону; id — form-field-datetime-in-timezone-{fieldname}.
        const input = canvasElement.querySelector(
            "#form-field-datetime-in-timezone-meeting"
        );
        await expect(input).toBeInTheDocument();
        await expect(input).toHaveAttribute("type", "datetime-local");
        // Смещение 0 — значение не меняется.
        await expect(input).toHaveValue("2024-01-15T10:30");
    }}
/>

<Story
    name="Timezone shift"
    args={{
        fieldname: "meeting",
        value: "2024-01-15T10:30Z",
        timezoneOffset: 60,
    }}
    play={async ({ canvasElement }) => {
        const input = canvasElement.querySelector(
            "#form-field-datetime-in-timezone-meeting"
        );
        // timezoneOffset задаётся в минутах: 60 → минус один час.
        await expect(input).toHaveValue("2024-01-15T09:30");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "meeting",
        value: "2024-01-15T10:30Z",
        timezoneOffset: 0,
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        // Читаемый текст зависит от локали, проверяем только непустоту.
        const paragraph = canvasElement.querySelector("p");
        await expect(paragraph).toBeInTheDocument();
        await expect(paragraph).toHaveTextContent(/\S/);
        expect(canvasElement.querySelector("input")).not.toBeInTheDocument();
    }}
/>

<Story
    name="Disabled"
    args={{
        fieldname: "meeting",
        value: "2024-01-15T10:30Z",
        timezoneOffset: 0,
        disabled: true,
    }}
    play={async ({ canvasElement }) => {
        const input = canvasElement.querySelector(
            "#form-field-datetime-in-timezone-meeting"
        );
        await expect(input).toBeDisabled();
    }}
/>
