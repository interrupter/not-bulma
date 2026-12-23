<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIList from "./ui.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIList",
        component: UIList,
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
        const list = canvasElement.querySelector(".list");
        await expect(list).toBeInTheDocument();
        await expect(canvasElement.querySelectorAll(".list-item")).toHaveLength(2);
        await expect(
            canvas.getByRole("heading", { level: 6, name: "Первый" })
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("heading", { level: 6, name: "Второй" })
        ).toBeInTheDocument();
    }}
/>

<Story
    name="Empty"
    args={{ items: [] }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // пустой список заменяется плейсхолдером
        await expect(canvasElement.querySelector(".list")).toBeNull();
        const heading = canvas.getByRole("heading", {
            level: 4,
            name: "not-node:empty_list_placeholder",
        });
        await expect(heading).toHaveClass("is-4");
        await expect(
            canvasElement.querySelectorAll(".list-item")
        ).toHaveLength(0);
    }}
/>

<Story
    name="Item Length"
    args={{
        items: [{ id: 1, title: "Первый" }],
        itemLength: 5,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // itemLength задает CSS-переменную --length для списка
        const list = canvasElement.querySelector(".list");
        await expect(list).toHaveAttribute("style", "--length: 5;");
    }}
/>

<Story
    name="Modifiers And Classes"
    args={{
        items: [{ id: 1, title: "Первый" }],
        classes: "my-list",
        actionsVisible: true,
        itemsHoverable: true,
        overflowEllipsis: true,
        hiddenImages: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const list = canvasElement.querySelector(".list");
        await expect(list).toHaveClass("list");
        await expect(list).toHaveClass("my-list");
        await expect(list).toHaveClass("has-visible-pointer-controls");
        await expect(list).toHaveClass("has-hoverable-list-items");
        await expect(list).toHaveClass("has-overflow-ellipsis");
        await expect(list).toHaveClass("has-hidden-images");
        // пользовательские классы списка не протекают в элементы
        const item = canvasElement.querySelector(".list-item");
        await expect(item).not.toHaveClass("my-list");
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
        const buttons = canvasElement.querySelectorAll(
            ".list-item-controls button"
        );
        await expect(buttons).toHaveLength(2);
        await userEvent.click(buttons[0]);
        await expect(args.actions[0].action).toHaveBeenCalledTimes(1);
        await expect(args.actions[0].action).toHaveBeenCalledWith({
            id: 1,
            title: "Первый",
        });
    }}
/>

<Story
    name="Click Through"
    args={{
        items: [{ id: 1, title: "Первый" }],
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvasElement.querySelector(".list-item"));
        await expect(args.onclick).toHaveBeenCalledTimes(1);
        await expect(args.onclick).toHaveBeenCalledWith({ id: 1, title: "Первый" });
    }}
/>
