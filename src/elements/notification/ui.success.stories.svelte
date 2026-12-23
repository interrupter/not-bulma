<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UISuccess from "./ui.success.svelte";

    const { Story } = defineMeta({
        title: "Elements/Notifications/UISuccess",
        component: UISuccess,
        tags: ["autodocs"],
        argTypes: {
            title: { type: "text" },
            message: { type: "text" },
        },
    });
</script>

<Story
    name="Success"
    args={{ title: "Success", message: "Changes saved" }}
/>

<Story
    name="With Content"
    args={{ title: "Done", message: "All changes were saved" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Done")).toBeInTheDocument();
        await expect(
            canvas.getByText("All changes were saved"),
        ).toBeInTheDocument();
        await expect(
            canvasElement.querySelector(".message.is-success"),
        ).toBeInTheDocument();
    }}
/>
