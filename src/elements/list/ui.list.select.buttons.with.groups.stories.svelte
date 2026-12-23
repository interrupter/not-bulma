<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import {
        expect,
        fn,
        userEvent,
        waitFor,
        within,
    } from "storybook/test";

    import UIListSelectButtonsWithGroups from "./ui.list.select.buttons.with.groups.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIListSelectButtonsWithGroups",
        component: UIListSelectButtonsWithGroups,
        tags: ["autodocs"],
    });

    // группа: id, заголовок и кнопки-переключатели; у каждой кнопки value.group совпадает с id группы.
    // поле selected обязательно: ui.buttons.switchers биндит его в ui.button.switch
    // (bind:selected={undefined} запрещён, когда у selected есть fallback)
    const makeVariants = () => [
        {
            id: 1,
            title: "Группа альфа",
            description: {
                values: [
                    {
                        id: 11,
                        title: "Альфа 1",
                        value: { id: 11, group: 1 },
                        selected: false,
                    },
                    {
                        id: 12,
                        title: "Альфа 2",
                        value: { id: 12, group: 1 },
                        selected: false,
                    },
                ],
            },
        },
        {
            id: 2,
            title: "Группа бета",
            description: {
                values: [
                    {
                        id: 21,
                        title: "Бета 1",
                        value: { id: 21, group: 2 },
                        selected: false,
                    },
                    {
                        id: 22,
                        title: "Бета 2",
                        value: { id: 22, group: 2 },
                        selected: false,
                    },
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
        // две кнопки действий и четыре кнопки-переключателя;
        // кнопки действий добавляются в onMount, поэтому ищем их через findByRole
        await expect(
            await canvas.findByRole("button", { name: "Выбрать все" })
        ).toBeInTheDocument();
        await expect(
            await canvas.findByRole("button", {
                name: "Снять выделение со всех",
            })
        ).toBeInTheDocument();
        // четыре переключателя — по точному имени: regex /^Альфа/ захватил бы
        // лишней кнопкой вложенную div[role=button] обёртку группы, у которой
        // имя вычисляется из содержимого и начинается с «Альфа 1»
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Альфа 2" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Бета 1" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Бета 2" })
        ).toBeInTheDocument();
        // при монтировании ничего не выбрано — onchange не вызывается
        await expect(args.onchange).not.toHaveBeenCalled();
        // клик по кнопке-переключателю выбирает её
        await userEvent.click(canvas.getByRole("button", { name: "Альфа 1" }));
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).toHaveClass("is-success");
        // onchange вызывается асинхронно (setTimeout внутри action)
        await waitFor(() => expect(args.onchange).toHaveBeenCalledTimes(1));
        await expect(args.onchange).toHaveBeenCalledWith({
            fieldname: "list-select-tags",
            value: { 1: [{ groupId: 1, valueId: 11 }], 2: [] },
        });
        // повторный клик снимает выбор
        await userEvent.click(canvas.getByRole("button", { name: "Альфа 1" }));
        await waitFor(() => expect(args.onchange).toHaveBeenCalledTimes(2));
        await expect(args.onchange).toHaveBeenLastCalledWith({
            fieldname: "list-select-tags",
            value: { 1: [], 2: [] },
        });
    }}
/>

<Story
    name="Select All and Deselect All"
    args={{
        variants: makeVariants(),
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // «Выбрать все» синхронно выбирает все кнопки всех групп
        await userEvent.click(
            await canvas.findByRole("button", { name: "Выбрать все" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            fieldname: "list-select-tags",
            value: {
                1: [
                    { groupId: 1, valueId: 11 },
                    { groupId: 1, valueId: 12 },
                ],
                2: [
                    { groupId: 2, valueId: 21 },
                    { groupId: 2, valueId: 22 },
                ],
            },
        });
        // все четыре переключателя подсвечены
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).toHaveClass("is-success");
        await expect(
            canvas.getByRole("button", { name: "Альфа 2" })
        ).toHaveClass("is-success");
        await expect(
            canvas.getByRole("button", { name: "Бета 1" })
        ).toHaveClass("is-success");
        await expect(
            canvas.getByRole("button", { name: "Бета 2" })
        ).toHaveClass("is-success");
        // «Снять выделение со всех» убирает выбор со всех кнопок
        await userEvent.click(
            await canvas.findByRole("button", {
                name: "Снять выделение со всех",
            })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(2);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            fieldname: "list-select-tags",
            value: { 1: [], 2: [] },
        });
        await expect(
            canvas.getByRole("button", { name: "Альфа 1" })
        ).not.toHaveClass("is-success");
    }}
/>

<Story
    name="Multiple Selection in One Group"
    args={{
        variants: makeVariants(),
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // в этой версии компоненты можно выбрать несколько кнопок одной группы
        await userEvent.click(canvas.getByRole("button", { name: "Альфа 1" }));
        await userEvent.click(canvas.getByRole("button", { name: "Альфа 2" }));
        await waitFor(() => expect(args.onchange).toHaveBeenCalledTimes(2));
        await expect(args.onchange).toHaveBeenLastCalledWith({
            fieldname: "list-select-tags",
            value: {
                1: [
                    { groupId: 1, valueId: 11 },
                    { groupId: 1, valueId: 12 },
                ],
                2: [],
            },
        });
    }}
/>
