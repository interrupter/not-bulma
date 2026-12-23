<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, waitFor, within } from "storybook/test";

    import UITag from "./ui.tag.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UITag",
        component: UITag,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("tag");
        await expect(tag).toHaveAttribute("id", "tag-tagId");
        await expect(tag).toHaveClass("tag");
        await expect(tag).toHaveClass("is-info");
    }}
/>

<Story
    name="Custom Title"
    args={{ title: "my.tag" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("my.tag")).toBeInTheDocument();
    }}
/>

<Story
    name="No Title"
    args={{ title: "" }}
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector(".tag")).toBeNull();
    }}
/>

<Story
    name="Color Danger"
    args={{ color: "danger" }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveClass("is-danger");
    }}
/>

<Story
    name="Bold"
    args={{ bold: true }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveClass("has-text-weight-bold");
    }}
/>

<Story
    name="Click Action"
    args={{ action: fn() }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByText("tag"));
        await expect(args.action).toHaveBeenCalledTimes(1);
    }}
/>

<Story
    name="Update Event"
    args={{ register: fn() }}
    play={async ({ canvasElement, args }) => {
        const events = args.register.mock.calls[0][0];
        events["tag-tagId:update"]({ title: "updated" });
        await waitFor(() => {
            const tag = canvasElement.querySelector(".tag");
            expect(tag).toHaveTextContent("updated");
        });
    }}
/>
