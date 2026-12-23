<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIListSelect from "./ui.list.select.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIListSelect",
        component: UIListSelect,
        tags: ["autodocs"],
    });

    // вариант списка: id варианта, id его значения и id кнопки должны совпадать
    const makeVariants = () => [
        {
            id: 1,
            title: "Альфа",
            value: { id: 1, name: "alpha" },
            description: {
                values: [
                    {
                        id: 1,
                        title: "Альфа",
                        value: { id: 1, name: "alpha" },
                    },
                ],
            },
        },
        {
            id: 2,
            title: "Бета",
            value: { id: 2, name: "beta" },
            description: {
                values: [
                    {
                        id: 2,
                        title: "Бета",
                        value: { id: 2, name: "beta" },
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
        // заголовок варианта тоже имеет role="button", поэтому кнопки
        // ищем только внутри описаний элементов списка
        const descriptions = canvasElement.querySelectorAll(
            ".list-item-description"
        );
        // два варианта с заголовками пятого уровня
        await expect(
            canvas.getByRole("heading", { level: 5, name: "Альфа" })
        ).toHaveClass("is-5");
        await expect(
            canvas.getByRole("heading", { level: 5, name: "Бета" })
        ).toBeInTheDocument();
        // onMount автоматически выбирает первый вариант (atLeastOne=true по умолчанию)
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "list-select",
            value: [{ id: 1, name: "alpha" }],
        });
        // в режиме single-select клик по второму варианту переключает выбор
        await userEvent.click(
            within(descriptions[1]).getByRole("button", { name: "Бета" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(2);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select",
            value: [{ id: 2, name: "beta" }],
        });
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
        const descriptions = canvasElement.querySelectorAll(
            ".list-item-description"
        );
        // при монтировании автоматически выбирается первый вариант
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenCalledWith({
            field: "list-select",
            value: [{ id: 1, name: "alpha" }],
        });
        // добавляем второй вариант — выбраны оба
        await userEvent.click(
            within(descriptions[1]).getByRole("button", { name: "Бета" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(2);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select",
            value: [
                { id: 1, name: "alpha" },
                { id: 2, name: "beta" },
            ],
        });
        // снимаем выбор с первого — второй остаётся
        await userEvent.click(
            within(descriptions[0]).getByRole("button", { name: "Альфа" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(3);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select",
            value: [{ id: 2, name: "beta" }],
        });
        // клик по последнему выбранному варианту блокируется (atLeastOne=true),
        // но onchange всё равно вызывается с тем же значением
        await userEvent.click(
            within(descriptions[1]).getByRole("button", { name: "Бета" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(4);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select",
            value: [{ id: 2, name: "beta" }],
        });
    }}
/>

<Story
    name="At Least One Disabled"
    args={{
        atLeastOne: false,
        variants: makeVariants(),
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const descriptions = canvasElement.querySelectorAll(
            ".list-item-description"
        );
        // при atLeastOne=false при монтировании ничего не выбирается
        await expect(
            canvasElement.querySelectorAll(".list-item")
        ).toHaveLength(2);
        await expect(args.onchange).not.toHaveBeenCalled();
        // выбираем вариант
        await userEvent.click(
            within(descriptions[0]).getByRole("button", { name: "Альфа" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(1);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select",
            value: [{ id: 1, name: "alpha" }],
        });
        // повторный клик по тому же варианту снимает выбор
        await userEvent.click(
            within(descriptions[0]).getByRole("button", { name: "Альфа" })
        );
        await expect(args.onchange).toHaveBeenCalledTimes(2);
        await expect(args.onchange).toHaveBeenLastCalledWith({
            field: "list-select",
            value: [],
        });
    }}
/>

<Story
    name="With Preset Value"
    args={{
        variants: makeVariants(),
        value: [{ id: 2, name: "beta" }],
        onchange: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        // при наличии готового значения автовыборка не выполняется
        // и onchange при монтировании не вызывается
        await expect(
            canvasElement.querySelectorAll(".list-item")
        ).toHaveLength(2);
        await expect(args.onchange).not.toHaveBeenCalled();
    }}
/>
