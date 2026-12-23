<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";
    import UISelectMultiple from "./ui.select.multiple.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UISelectMultiple",
        component: UISelectMultiple,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "tags",
        value: [],
        variants: [
            { id: "1", title: "One" },
            { id: "2", title: "Two" },
            { id: "3", title: "Three" },
        ],
        emptyValueEnabled: false,
        rows: 3,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const listbox = canvas.getByRole("listbox");
        await expect(listbox).toHaveAttribute("multiple", "");
        await expect(canvas.getAllByRole("option")).toHaveLength(3);
        await expect(args.onchange).not.toHaveBeenCalled();
    }}
/>

<Story
    name="SelectMultiple"
    args={{
        fieldname: "tags",
        value: [],
        variants: [
            { id: "1", title: "One" },
            { id: "2", title: "Two" },
            { id: "3", title: "Three" },
        ],
        emptyValueEnabled: false,
        rows: 3,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const listbox = canvas.getByRole("listbox");
        await userEvent.selectOptions(listbox, ["1", "3"]);
        await expect(args.onchange).toHaveBeenCalledWith({
            value: ["1", "3"],
            field: "tags",
            variants: [
                { id: "1", title: "One" },
                { id: "3", title: "Three" },
            ],
        });
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "tags",
        value: ["1"],
        variants: [
            { id: "1", title: "One" },
            { id: "2", title: "Two" },
        ],
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("One")).toBeInTheDocument();
        await expect(canvas.queryByRole("listbox")).not.toBeInTheDocument();
    }}
/>