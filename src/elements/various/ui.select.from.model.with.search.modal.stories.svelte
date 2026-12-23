<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, waitFor } from "storybook/test";

    import UISelectFromModelWithSearchModal from "./ui.select.from.model.with.search.modal.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UISelectFromModelWithSearchModal",
        component: UISelectFromModelWithSearchModal,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default Empty"
    play={async ({ canvas }) => {
        const buttons = canvas.getAllByRole("button");
        await expect(buttons).toHaveLength(2);
        // первая — заглушка пустого значения, отключена
        await expect(buttons[0]).toBeDisabled();
        await expect(buttons[0]).toHaveTextContent(
            "not-node:field_value_is_empty_placeholder"
        );
        // вторая — кнопка открытия (не кликаем: сервис не зарегистрирован)
        await expect(buttons[1]).toBeEnabled();
        await expect(buttons[1]).toHaveClass("is-warning");
    }}
/>

<Story
    name="With Model Data"
    args={{ value: "1", modelData: { _id: "42" } }}
    play={async ({ canvas }) => {
        // загрузка падает (сервис не задан), но modelData остаётся
        await waitFor(() => {
            const modelButton = canvas.getByRole("button", { name: "42" });
            expect(modelButton).toBeEnabled();
        });
        await expect(canvas.getAllByRole("button")).toHaveLength(3);
        // заглушки пустого значения больше нет
        await expect(
            canvas.queryByRole("button", {
                name: "not-node:field_value_is_empty_placeholder",
            })
        ).not.toBeInTheDocument();
    }}
/>

<Story
    name="Readonly Hides Actions"
    args={{ value: "1", modelData: { _id: "7" }, readonly: true }}
    play={async ({ canvas }) => {
        await waitFor(() => {
            expect(canvas.getAllByRole("button")).toHaveLength(1);
        });
        const only = canvas.getByRole("button", { name: "7" });
        await expect(only).toBeDisabled();
    }}
/>

<Story
    name="Reset Clears Selection"
    args={{ value: "1", modelData: { _id: "7" }, onchange: fn() }}
    play={async ({ canvas, canvasElement, args }) => {
        await waitFor(() => {
            expect(canvas.getAllByRole("button")).toHaveLength(3);
        });
        await expect(canvasElement.querySelector(".fa-times")).toBeInTheDocument();
        // reset — третья кнопка
        await userEvent.click(canvas.getAllByRole("button")[2]);
        await waitFor(() => {
            expect(args.onchange).toHaveBeenCalledWith({
                field: "",
                value: undefined,
            });
        });
        // value очищен — снова заглушка пустого значения
        await waitFor(() => {
            expect(
                canvas.getByRole("button", {
                    name: "not-node:field_value_is_empty_placeholder",
                })
            ).toBeDisabled();
        });
    }}
/>

<Story
    name="Value Without Service Stays Empty"
    args={{ value: "5" }}
    play={async ({ canvas }) => {
        // загрузка падает (сервис не задан) — остаётся заглушка,
        // но value истинно, поэтому видны и open, и reset
        await waitFor(() => {
            const placeholder = canvas.getByRole("button", {
                name: "not-node:field_value_is_empty_placeholder",
            });
            expect(placeholder).toBeDisabled();
        });
        await expect(canvas.getAllByRole("button")).toHaveLength(3);
    }}
/>