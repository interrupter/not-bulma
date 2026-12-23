<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";
    import UISwitchList from "./ui.switch.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UISwitchList",
        component: UISwitchList,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "switches",
        value: ["a"],
        variants: [
            { id: "a", title: "Alpha" },
            { id: "b", title: "Beta" },
        ],
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByLabelText("Alpha")).toBeChecked();
        await expect(canvas.getByLabelText("Beta")).not.toBeChecked();
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "switches",
        value: ["a", "b"],
        variants: [
            { id: "a", title: "Alpha" },
            { id: "b", title: "Beta" },
        ],
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Alpha, Beta")).toBeInTheDocument();
        await expect(canvas.queryAllByRole("checkbox")).toHaveLength(0);
    }}
/>