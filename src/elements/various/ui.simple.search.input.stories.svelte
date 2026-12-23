<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent } from "storybook/test";

    import UISimpleSearchInput from "./ui.simple.search.input.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UISimpleSearchInput",
        component: UISimpleSearchInput,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    play={async ({ canvas, canvasElement }) => {
        const input = canvas.getByRole("textbox");
        await expect(input).toHaveAttribute("id", "form-field-textfield-searchTermInput");
        // placeholder идёт через $LOCALE, ключа нет → литерал
        await expect(input).toHaveAttribute("placeholder", "not-node:field_search_placeholder");
        // иконка поиска
        await expect(canvasElement.querySelector(".fa-magnifying-glass")).toBeInTheDocument();
    }}
/>

<Story
    name="Typing"
    play={async ({ canvas }) => {
        const input = canvas.getByRole("textbox");
        await userEvent.type(input, "hello");
        await expect(input).toHaveValue("hello");
    }}
/>

<Story
    name="Custom Placeholder"
    args={{ placeholder: "Custom search" }}
    play={async ({ canvas }) => {
        const input = canvas.getByRole("textbox");
        await expect(input).toHaveAttribute("placeholder", "Custom search");
    }}
/>
