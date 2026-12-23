<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";
    import UISelect from "./ui.select.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UISelect",
        component: UISelect,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Render"
    args={{
        fieldname: "city",
        value: "msk",
        variants: [
            { id: "msk", title: "Moscow" },
            { id: "spb", title: "Saint Petersburg" },
        ],
        emptyValueEnabled: false,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const combobox = canvas.getByRole("combobox");
        await expect(combobox).toHaveValue("msk");
        await expect(canvas.getAllByRole("option")).toHaveLength(2);
        await expect(args.onchange).not.toHaveBeenCalled();
    }}
/>

<Story
    name="SelectOption"
    args={{
        fieldname: "city",
        value: "msk",
        variants: [
            { id: "msk", title: "Moscow" },
            { id: "spb", title: "Saint Petersburg" },
        ],
        emptyValueEnabled: false,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const combobox = canvas.getByRole("combobox");
        await userEvent.selectOptions(combobox, "spb");
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "city",
            value: "spb",
        });
        await expect(combobox).toHaveValue("spb");
    }}
/>

<Story
    name="AutoSelectOnMount"
    args={{
        fieldname: "city",
        value: "",
        variants: [
            { id: "msk", title: "Moscow" },
            { id: "spb", title: "Saint Petersburg" },
        ],
        emptyValueEnabled: true,
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "city",
            value: "msk",
        });
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("combobox")).toHaveValue("msk");
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "city",
        value: "msk",
        variants: [
            { id: "msk", title: "Moscow" },
            { id: "spb", title: "Saint Petersburg" },
        ],
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Moscow")).toBeInTheDocument();
        await expect(canvas.queryByRole("combobox")).not.toBeInTheDocument();
    }}
/>