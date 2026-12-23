<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within, userEvent } from "storybook/test";

    import UIEndlessListNavigation from "./ui.endless.list.navigation.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIEndlessListNavigation",
        component: UIEndlessListNavigation,
        tags: ["autodocs"],
    });

    // LOCALE в тестах пуст, Proxy-словарь возвращает ключ как есть,
    // поэтому кнопки получают буквальные имена локализации
    const PREV = "not-node:list_navigation_prev_button_label";
    const NEXT = "not-node:list_navigation_next_button_label";
</script>

<Story
    name="Default"
    args={{ page: 2, pages: 5 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // середина диапазона: доступны и назад, и вперёд, и счётчик страниц
        await expect(canvas.getByRole("button", { name: PREV })).toBeInTheDocument();
        await expect(canvas.getByRole("button", { name: NEXT })).toBeInTheDocument();
        const box = canvasElement.querySelector(".column.box");
        await expect(box).toBeInTheDocument();
        await expect(box.textContent.trim()).toBe("2 / 5");
        // клик по кнопке вызывает диспатч "next" — событие не наблюдаемо
        // из истории (createEventDispatcher), проверяем работоспособность кнопки
        await userEvent.click(canvas.getByRole("button", { name: NEXT }));
        await expect(canvas.getByRole("button", { name: NEXT })).toBeInTheDocument();
    }}
/>

<Story
    name="Первая страница"
    args={{ page: 1, pages: 3 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // на первой странице кнопки "назад" нет, но счётчик и "вперёд" есть
        await expect(canvas.queryByRole("button", { name: PREV })).toBeNull();
        await expect(canvas.getByRole("button", { name: NEXT })).toBeInTheDocument();
        const box = canvasElement.querySelector(".column.box");
        await expect(box).toBeInTheDocument();
        await expect(box.textContent.trim()).toBe("1 / 3");
    }}
/>

<Story
    name="Последняя страница"
    args={{ page: 3, pages: 3 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // на последней странице кнопки "вперёд" нет, но счётчик и "назад" есть
        await expect(canvas.getByRole("button", { name: PREV })).toBeInTheDocument();
        await expect(canvas.queryByRole("button", { name: NEXT })).toBeNull();
        const box = canvasElement.querySelector(".column.box");
        await expect(box).toBeInTheDocument();
        await expect(box.textContent.trim()).toBe("3 / 3");
    }}
/>

<Story
    name="Одна страница"
    args={{ page: 1, pages: 1 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // при единственной странице ни кнопок, ни счётчика не отрисовывается
        await expect(canvas.queryAllByRole("button")).toHaveLength(0);
        await expect(canvasElement.querySelector(".column.box")).toBeNull();
    }}
/>

<Story
    name="Без страниц"
    args={{ page: 0, pages: 0 }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // при pages=0 навигация не отрисовывается вовсе
        await expect(canvasElement.querySelector(".columns")).toBeNull();
        await expect(canvas.queryAllByRole("button")).toHaveLength(0);
    }}
/>
