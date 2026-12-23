<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within, userEvent } from "storybook/test";

    import UIEndlessList from "./ui.endless.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIEndlessList",
        component: UIEndlessList,
        tags: ["autodocs"],
    });

    // LOCALE в тестах пуст, Proxy-словарь возвращает ключ как есть,
    // поэтому кнопки навигации получают буквальные имена локализации
    const PREV = "not-node:list_navigation_prev_button_label";
    const NEXT = "not-node:list_navigation_next_button_label";

    // данные бесконечного списка: list — элементы с уникальными id
    // (keyed each), page/pages — состояние пагинации для навигации
    const makeData = (overrides = {}) => ({
        list: [
            { _id: 1, id: 1, title: "Первый элемент" },
            { _id: 2, id: 2, title: "Второй элемент" },
            { _id: 3, id: 3, title: "Третий элемент" },
        ],
        skip: 0,
        count: 3,
        page: 1,
        pages: 1,
        ...overrides,
    });
</script>

<Story
    name="Default"
    args={{ data: makeData() }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // отрисованы все три элемента списка
        const items = canvas.getAllByRole("button");
        await expect(items).toHaveLength(3);
        await expect(
            canvas.getByRole("button", { name: "Первый элемент" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Второй элемент" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("button", { name: "Третий элемент" })
        ).toBeInTheDocument();
        // при pages=1 навигация не показывает ни кнопок, ни счётчика
        await expect(canvasElement.querySelector(".column.box")).toBeNull();
        // клик по элементу вызывает цепочку select() — диспатч "select"
        // не наблюдаем из истории (createEventDispatcher), проверяем,
        // что цепочка отрабатывает без ошибок
        await userEvent.click(canvas.getByRole("button", { name: "Первый элемент" }));
        await expect(canvas.getAllByRole("button")).toHaveLength(3);
    }}
/>

<Story
    name="Empty list"
    args={{ data: makeData({ list: [], page: 0, pages: 0 }) }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // вместо элементов отображается заглушка пустого списка
        await expect(
            canvas.getByRole("heading", {
                level: 4,
                name: "not-node:empty_list_placeholder",
            })
        ).toBeInTheDocument();
        // кнопок нет ни у элементов, ни у навигации (pages=0)
        await expect(canvas.queryAllByRole("button")).toHaveLength(0);
        await expect(canvasElement.querySelector(".columns")).toBeNull();
    }}
/>

<Story
    name="С пагинацией"
    args={{
        data: makeData({
            list: [
                { _id: 1, id: 1, title: "Элемент первой страницы" },
                { _id: 2, id: 2, title: "Элемент первой страницы 2" },
            ],
            page: 2,
            pages: 4,
        }),
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // элементы списка отрисованы
        await expect(
            canvas.getByRole("button", { name: "Элемент первой страницы" })
        ).toBeInTheDocument();
        // навигация: обе кнопки и счётчик страниц
        await expect(canvas.getByRole("button", { name: PREV })).toBeInTheDocument();
        await expect(canvas.getByRole("button", { name: NEXT })).toBeInTheDocument();
        const box = canvasElement.querySelector(".column.box");
        await expect(box).toBeInTheDocument();
        await expect(box.textContent.trim()).toBe("2 / 4");
        // всего кнопок: два элемента плюс две кнопки навигации
        await expect(canvas.getAllByRole("button")).toHaveLength(4);
    }}
/>
