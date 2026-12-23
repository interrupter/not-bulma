<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIListSelectWithGroups from "./ui.list.select.with.groups.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIListSelectWithGroups",
        component: UIListSelectWithGroups,
        tags: ["autodocs"],
    });

    // группа: id, заголовок и кнопки; у каждой кнопки value.group совпадает с id группы.
    // id групп — строки: в multiple-режиме компонент перебирает ключи объекта
    // (они всегда строки) и сравнивает их со строгим равенством
    const makeVariants = () => [
        {
            id: "1",
            title: "Группа альфа",
            description: {
                values: [
                    { id: 11, title: "Альфа 1", value: { id: 11, group: "1" } },
                    { id: 12, title: "Альфа 2", value: { id: 12, group: "1" } },
                ],
            },
        },
        {
            id: "2",
            title: "Группа бета",
            description: {
                values: [
                    { id: 21, title: "Бета 1", value: { id: 21, group: "2" } },
                    { id: 22, title: "Бета 2", value: { id: 22, group: "2" } },
                ],
            },
        },
    ];
</script>

<Story
    name="Default"
    args={{
        variants: makeVariants(),
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // заголовки групп — пятого уровня
        await expect(
            canvas.getByRole("heading", { level: 5, name: "Группа альфа" })
        ).toHaveClass("is-5");
        // при монтировании автоматически выбирается первая кнопка первой группы
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "list-select-tags",
            value: { id: 11, group: "1" },
        });
        // выбранная кнопка подсвечивается
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).toHaveClass("is-success");
        // клик по кнопке другой группы переключает выбор
        await userEvent.click(canvas.getByRole("button", { name: "Бета 2" }));
        await expect(args.onchange).toHaveBeenCalledTimes(2);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select-tags",
            value: { id: 22, group: "2" },
        });
        // прежняя кнопка теряет подсветку, новая её получает
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).not.toHaveClass("is-success");
        await expect(
            canvas.getByRole("button", { name: "Бета 2" })
        ).toHaveClass("is-success");
    }}
/>

<Story
    name="Multiple"
    args={{
        multiple: true,
        variants: makeVariants(),
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // при монтировании выбирается первая кнопка первой группы
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "list-select-tags",
            value: { 1: { id: 11, group: "1" } },
        });
        // добавляем кнопку из другой группы — в значении обе группы
        await userEvent.click(canvas.getByRole("button", { name: "Бета 1" }));
        await expect(args.onchange).toHaveBeenCalledTimes(2);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select-tags",
            value: {
                1: { id: 11, group: "1" },
                2: { id: 21, group: "2" },
            },
        });
        // onlyOneInGroup=true: клик по другой кнопке той же группы заменяет выбор
        await userEvent.click(canvas.getByRole("button", { name: "Альфа 2" }));
        await expect(args.onchange).toHaveBeenCalledTimes(3);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select-tags",
            value: {
                1: { id: 12, group: "1" },
                2: { id: 21, group: "2" },
            },
        });
        // подсветка перешла с «Альфа 1» на «Альфа 2»
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).not.toHaveClass("is-success");
        await expect(
            canvas.getByRole("button", { name: "Альфа 2" })
        ).toHaveClass("is-success");
    }}
/>

<Story
    name="With Preset Value"
    args={{
        variants: makeVariants(),
        value: { group: "1", id: 12 },
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // готовое значение применяется при монтировании без вызова onchange
        await expect(args.onchange).not.toHaveBeenCalled();
        await expect(
            canvas.getByRole("button", { name: "Альфа 2" })
        ).toHaveClass("is-success");
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).not.toHaveClass("is-success");
    }}
/>
