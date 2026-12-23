<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIButton from "./ui.button.svelte";

    const { Story } = defineMeta({
        title: "Elements/Buttons/UIButton",
        component: UIButton,
        tags: ["autodocs"],
        argTypes: {
            title: { type: "text" },
            color: {
                control: "select",
                options: [
                    "",
                    "primary",
                    "link",
                    "info",
                    "success",
                    "warning",
                    "danger",
                ],
            },
            size: {
                control: "select",
                options: ["", "small", "medium", "large"],
            },
            state: {
                control: "select",
                options: ["", "success", "info", "warning", "danger"],
            },
        },
    });

    const customContent = createRawSnippet(() => ({
        render: () => `<span data-testid="custom-content">Custom content</span>`,
    }));
</script>

<Story name="Button" args={{ title: "Click me", color: "primary" }} />

<Story
    name="Click"
    args={{ title: "Click me", value: "clicked", onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Click me" }));
        await expect(args.onclick).toHaveBeenCalledWith({
            event: expect.anything(),
            value: "clicked",
        });
    }}
/>

<Story
    name="Disabled"
    args={{ title: "Click me", disabled: true, onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole("button", { name: "Click me" });
        await expect(button).toBeDisabled();
        await userEvent.click(button);
        await expect(args.onclick).not.toHaveBeenCalled();
    }}
/>

<Story
    name="Loading"
    args={{ title: "Click me", loading: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("button", { name: "Click me" }),
        ).toHaveClass("is-loading");
    }}
/>

<Story
    name="With Children"
    args={{ children: customContent, value: "child", onclick: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByTestId("custom-content")).toBeInTheDocument();
        await userEvent.click(canvas.getByRole("button"));
        await expect(args.onclick).toHaveBeenCalledWith({
            event: expect.anything(),
            value: "child",
        });
    }}
/>
