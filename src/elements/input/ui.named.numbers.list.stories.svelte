<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UINameNumbersList from "./ui.named.numbers.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/Inputs/UINameNumbersList",
        component: UINameNumbersList,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{
        fieldname: "numbers_list",
        label: "Numbers",
        value: { a: 1, b: 2 },
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // Заголовок рендерится через UITitle как h5.title.
        const title = canvas.getByText("Numbers");
        await expect(title).toBeInTheDocument();
        expect(title.tagName).toBe("H5");
        // Строки для каждой пары ключ-значение.
        await expect(canvas.getByText("a")).toBeInTheDocument();
        await expect(canvas.getByText("1")).toBeInTheDocument();
        await expect(canvas.getByText("b")).toBeInTheDocument();
        await expect(canvas.getByText("2")).toBeInTheDocument();
        // По две кнопки "минус" на строку плюс одна "плюс" для добавления.
        expect(canvasElement.querySelectorAll("button")).toHaveLength(3);
    }}
/>

<Story
    name="Interaction"
    args={{
        fieldname: "numbers_list",
        label: "Numbers",
        value: { a: 1, b: 2 },
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // Строка добавления: текстовое поле с именем и числовое поле.
        const textfield = canvas.getByPlaceholderText("new item");
        const numberfield = canvasElement.querySelector('input[type="number"]');

        await userEvent.type(textfield, "gamma");
        await userEvent.type(numberfield, "3");

        // Кликаем кнопку "плюс" (последняя из трёх).
        const buttons = canvasElement.querySelectorAll("button");
        await userEvent.click(buttons[buttons.length - 1]);

        // Компонент вызывает onchange напрямую (не через UICommon.onInput).
        await expect(args.onchange).toHaveBeenCalledWith({
            value: { a: 1, b: 2, gamma: 3 },
            field: "numbers_list",
        });
        // Новая строка появилась в списке.
        await expect(canvas.getByText("gamma")).toBeInTheDocument();
    }}
/>

<Story
    name="Remove"
    args={{
        fieldname: "numbers_list",
        label: "Numbers",
        value: { a: 1, b: 2 },
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // Первая кнопка "минус" удаляет первую строку ("a").
        const buttons = canvasElement.querySelectorAll("button");
        await userEvent.click(buttons[0]);

        await expect(args.onchange).toHaveBeenCalledWith({
            value: { b: 2 },
            field: "numbers_list",
        });
        expect(canvas.queryByText("a")).not.toBeInTheDocument();
        await expect(canvas.getByText("b")).toBeInTheDocument();
    }}
/>

<Story
    name="Readonly"
    args={{
        fieldname: "numbers_list",
        label: "Numbers",
        value: { a: 1, b: 2 },
        readonly: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // Строки отображаются, но без кнопок и строки добавления.
        await expect(canvas.getByText("a")).toBeInTheDocument();
        await expect(canvas.getByText("b")).toBeInTheDocument();
        expect(canvasElement.querySelectorAll("button")).toHaveLength(0);
        expect(
            canvas.queryByPlaceholderText("new item")
        ).not.toBeInTheDocument();
    }}
/>
