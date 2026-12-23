<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UICloseButton from "./ui.button.close.svelte";

    const { Story } = defineMeta({
        title: "Elements/Buttons/UICloseButton",
        component: UICloseButton,
        tags: ["autodocs"],
        argTypes: {
            size: {
                control: "select",
                options: ["", "small", "medium", "large"],
            },
        },
    });
</script>

<Story name="Close Button" />

<Story
    name="Click"
    args={{ value: "closed", onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // У кнопки закрытия нет видимого текста, доступное имя
        // берётся из aria-label по умолчанию
        await userEvent.click(
            canvas.getByRole("button", { name: "delete button" }),
        );
        await expect(args.onclick).toHaveBeenCalledWith({
            event: expect.anything(),
            value: "closed",
        });
    }}
/>

<Story
    name="Disabled"
    args={{ disabled: true, onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole("button", { name: "delete button" });
        await expect(button).toBeDisabled();
        await userEvent.click(button);
        await expect(args.onclick).not.toHaveBeenCalled();
    }}
/>
