<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within, userEvent } from "storybook/test";

    import UIEndlessListSimpleItem from "./ui.endless.list.simple.item.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIEndlessListSimpleItem",
        component: UIEndlessListSimpleItem,
        tags: ["autodocs"],
    });

    // Компонент диспатчит событие "click" через createEventDispatcher: такие события
    // не всплывают по DOM и не связываются через on*-пропсы, поэтому из истории
    // Storybook они не наблюдаются. Проверяем рендер и работоспособность
    // обработчиков (по образцу ui.simple.search.input.stories.svelte)
    const makeItem = () => ({ _id: 101, id: 42, title: "Элемент бесконечного списка" });
</script>

<Story
    name="Default"
    args={makeItem()}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // элемент отрисован как div[role="button"] с текстом заголовка
        const item = canvas.getByRole("button", { name: "Элемент бесконечного списка" });
        await expect(item).toBeInTheDocument();
        // элемент доступен с клавиатуры и оформлен как selectable box
        await expect(item).toHaveAttribute("tabindex", "0");
        await expect(item).toHaveClass("box");
        await expect(item).toHaveClass("list-item-selectable");
        // заголовок отрисован внутри span
        await expect(
            canvas.getByText("Элемент бесконечного списка")
        ).toBeInTheDocument();
    }}
/>

<Story
    name="Click и клавиатура"
    args={makeItem()}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const item = canvas.getByRole("button", { name: "Элемент бесконечного списка" });
        // клик и нажатие клавиши вызывают click() — диспатч события не наблюдаем
        // из истории (см. комментарий выше), проверяем, что обработчики
        // отрабатывают без ошибок и элемент остаётся в документе
        await userEvent.click(item);
        await expect(item).toBeInTheDocument();
        await item.focus();
        await userEvent.keyboard("Enter");
        await expect(item).toBeInTheDocument();
    }}
/>
