<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, waitFor } from "storybook/test";

    import UISelectFromModelOnDemandInline from "./ui.select.from.model.on.demand.inline.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UISelectFromModelOnDemandInline",
        component: UISelectFromModelOnDemandInline,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default Hidden"
    play={async ({ canvas, canvasElement }) => {
        // скрыт select, видна только кнопка добавления
        await expect(canvas.queryByRole("combobox")).not.toBeInTheDocument();
        const buttons = canvas.getAllByRole("button");
        await expect(buttons).toHaveLength(1);
        await expect(buttons[0]).toHaveClass("is-primary");
        await expect(canvasElement.querySelector(".fa-plus")).toBeInTheDocument();
    }}
/>

<Story
    name="Add Reveals Select"
    play={async ({ canvas, canvasElement }) => {
        await userEvent.click(canvas.getAllByRole("button")[0]);
        await waitFor(() => {
            // size="0" у select ломает роль combobox — ищем по тегу
            expect(canvasElement.querySelector("select")).not.toBeNull();
        });
        // поле с дефолтным fieldname
        await expect(
            canvasElement.querySelector("#form-field-select-selectFromModel")
        ).toBeInTheDocument();
        // кнопка добавления исчезли, остались resolve и reject
        await waitFor(() => {
            expect(canvas.getAllByRole("button")).toHaveLength(2);
        });
        await expect(canvasElement.querySelector(".fa-check")).toBeInTheDocument();
        await expect(canvasElement.querySelector(".fa-close")).toBeInTheDocument();
    }}
/>

<Story
    name="Resolve Callback"
    args={{ onresolve: fn() }}
    play={async ({ canvas, canvasElement, args }) => {
        await userEvent.click(canvas.getAllByRole("button")[0]);
        await waitFor(() => {
            expect(canvasElement.querySelector("select")).not.toBeNull();
        });
        // resolve — первая кнопка
        await userEvent.click(canvas.getAllByRole("button")[0]);
        await waitFor(() => {
            expect(args.onresolve).toHaveBeenCalledOnce();
        });
        // возврат в скрытое состояние
        await waitFor(() => {
            expect(canvas.getAllByRole("button")).toHaveLength(1);
        });
        await waitFor(() => {
            expect(canvasElement.querySelector("select")).toBeNull();
        });
    }}
/>

<Story
    name="Reject Callback"
    args={{ onreject: fn() }}
    play={async ({ canvas, canvasElement, args }) => {
        await userEvent.click(canvas.getAllByRole("button")[0]);
        await waitFor(() => {
            expect(canvasElement.querySelector("select")).not.toBeNull();
        });
        // reject — вторая кнопка
        await userEvent.click(canvas.getAllByRole("button")[1]);
        await waitFor(() => {
            expect(args.onreject).toHaveBeenCalledOnce();
        });
        await waitFor(() => {
            expect(canvas.getAllByRole("button")).toHaveLength(1);
        });
        await waitFor(() => {
            expect(canvasElement.querySelector("select")).toBeNull();
        });
    }}
/>