<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIListBlock from "./ui.list.block.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIListBlock",
        component: UIListBlock,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{
        items: [
            { id: 1, title: "Первый", description: "Описание первого" },
            { id: 2, title: "Второй" },
        ],
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const items = canvasElement.querySelectorAll(".list-item");
        await expect(items).toHaveLength(2);
        await expect(
            canvas.getByRole("heading", { level: 6, name: "Первый" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("heading", { level: 6, name: "Второй" })
        ).toBeInTheDocument();
        // первый и последний элементы получают свои классы
        await expect(items[0]).toHaveClass("list-item-first");
        await expect(items[0]).toHaveClass("list-item-at-0");
        await expect(items[1]).toHaveClass("list-item-last");
        await expect(items[1]).toHaveClass("list-item-at-1");
        // описание есть только у первого элемента
        await expect(
            canvasElement.querySelectorAll(".list-item-description")
        ).toHaveLength(1);
    }}
/>

<Story
    name="Item Classes"
    args={{
        items: [
            { id: 1, title: "Первый" },
            { id: 2, title: "Второй" },
        ],
        itemClasses: "my-item",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const items = canvasElement.querySelectorAll(".list-item");
        await expect(items).toHaveLength(2);
        // itemClasses становится commonClasses у каждого элемента
        await expect(items[0]).toHaveClass("my-item");
        await expect(items[1]).toHaveClass("my-item");
    }}
/>

<Story
    name="With Actions"
    args={{
        items: [
            { id: 1, title: "Первый" },
            { id: 2, title: "Второй" },
        ],
        actions: [{ title: "Действие", action: fn() }],
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // действия списка добавляются в каждый элемент
        const buttons = canvasElement.querySelectorAll(
            ".list-item-controls button"
        );
        await expect(buttons).toHaveLength(2);
        await userEvent.click(buttons[1]);
        // значением действия является объект элемента
        await expect(args.actions[0].action).toHaveBeenCalledTimes(1);
        await expect(args.actions[0].action).toHaveBeenCalledWith({
            id: 2,
            title: "Второй",
        });
    }}
/>

<Story
    name="Custom Id Field"
    args={{
        idFieldName: "uid",
        items: [
            { uid: "a", title: "Элемент А" },
            { uid: "b", title: "Элемент Б" },
        ],
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const items = canvasElement.querySelectorAll(".list-item");
        await expect(items).toHaveLength(2);
        await expect(
            canvas.getByRole("heading", { level: 6, name: "Элемент А" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("heading", { level: 6, name: "Элемент Б" })
        ).toBeInTheDocument();
    }}
/>

<Story
    name="Empty List"
    args={{ items: [] }}
    play={async ({ canvasElement }) => {
        // пустой массив не рендерит ни одного элемента
        await expect(
            canvasElement.querySelectorAll(".list-item")
        ).toHaveLength(0);
    }}
/>

<Story
    name="Click Through"
    args={{
        items: [{ id: 1, title: "Первый", description: "Описание первого" }],
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvasElement.querySelector(".list-item"));
        await expect(args.onclick).toHaveBeenCalledTimes(1);
        // обработчик получает объект элемента целиком
        await expect(args.onclick).toHaveBeenCalledWith({
            id: 1,
            title: "Первый",
            description: "Описание первого",
        });
    }}
/>
