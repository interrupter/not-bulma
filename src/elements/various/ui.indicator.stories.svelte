<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, waitFor, within } from "storybook/test";

    import UIIndicator from "./ui.indicator.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIIndicator",
        component: UIIndicator,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("light");
        await expect(tag).toHaveClass("tag");
        await expect(tag).toHaveClass("is-light");
    }}
/>

<Story
    name="Status Success"
    args={{ status: "success" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tag = canvas.getByText("success");
        await expect(tag).toHaveClass("is-success");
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
    name="Custom Labels"
    args={{ status: "custom", labels: { custom: "Custom Label" } }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Custom Label")).toBeInTheDocument();
    }}
/>

<Story
    name="Padding"
    args={{ padding: "small" }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveClass("is-padded-small");
    }}
/>

<Story
    name="Right Aligned"
    args={{ right: true }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveClass("is-sided");
        await expect(tag).toHaveClass("is-sided-right");
    }}
/>

<Story
    name="Update Event"
    args={{ register: fn() }}
    play={async ({ canvasElement, args }) => {
        const events = args.register.mock.calls[0][0];
        events["indicator-tagId:update"]({ status: "danger" });
        await waitFor(() => {
            const tag = canvasElement.querySelector(".tag");
            expect(tag).toHaveTextContent("danger");
            expect(tag).toHaveClass("is-danger");
        });
    }}
/>
