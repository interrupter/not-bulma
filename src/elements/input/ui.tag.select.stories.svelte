<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";
    import UITagSelect from "./ui.tag.select.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UITagSelect",
        component: UITagSelect,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "labels",
        value: ["existing"],
        variants: [
            { id: "existing", title: "Existing" },
            { id: "new", title: "New" },
        ],
        onchange: fn(),
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByText("Existing", { selector: "span" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "delete button" })
        ).toBeInTheDocument();
        const options = canvas.getAllByRole("option");
        await expect(options).toHaveLength(3);
        await expect(options[1]).toHaveTextContent("Existing");
        await expect(options[2]).toHaveTextContent("New");
        await expect(
            canvas.getByRole("button", { name: "not-node:add_label" })
        ).toBeInTheDocument();
    }}
/>

<Story
    name="AddAndRemove"
    args={{
        fieldname: "labels",
        value: ["existing"],
        variants: [
            { id: "existing", title: "Existing" },
            { id: "new", title: "New" },
        ],
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.selectOptions(canvas.getByRole("combobox"), "new");
        await userEvent.click(
            canvas.getByRole("button", { name: "not-node:add_label" })
        );
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "labels",
            value: ["existing", "new"],
        });
        const deleteButtons = canvas.getAllByRole("button", {
            name: "delete button",
        });
        await userEvent.click(deleteButtons[0]);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "labels",
            value: ["new"],
        });
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "labels",
        value: ["existing"],
        variants: [{ id: "existing", title: "Existing" }],
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByText("Existing", { selector: "span" })
        ).toBeInTheDocument();
        await expect(
            canvas.queryAllByRole("button", { name: "delete button" })
        ).toHaveLength(0);
        await expect(canvas.queryByRole("combobox")).not.toBeInTheDocument();
        await expect(
            canvas.queryByRole("button", { name: "not-node:add_label" })
        ).not.toBeInTheDocument();
    }}
/>