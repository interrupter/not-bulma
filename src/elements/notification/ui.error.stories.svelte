<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIError from "./ui.error.svelte";

    const { Story } = defineMeta({
        title: "Elements/Notifications/UIError",
        component: UIError,
        tags: ["autodocs"],
        argTypes: {
            title: { type: "text" },
            message: { type: "text" },
        },
    });
</script>

<Story name="Error" args={{ title: "Error", message: "Something went wrong" }} />

<Story
    name="With Content"
    args={{
        title: "Validation error",
        message: "Please check the form fields",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByText("Validation error"),
        ).toBeInTheDocument();
        await expect(
            canvas.getByText("Please check the form fields"),
        ).toBeInTheDocument();
        await expect(
            canvasElement.querySelector(".message.is-danger"),
        ).toBeInTheDocument();
    }}
/>
