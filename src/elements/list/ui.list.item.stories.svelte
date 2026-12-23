<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import {
        expect,
        fireEvent,
        fn,
        userEvent,
        within,
    } from "storybook/test";

    import UIListItem from "./ui.list.item.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIListItem",
        component: UIListItem,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    args={{
        title: "Элемент",
        description: "Описание элемента",
        value: { id: 1 },
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const item = canvasElement.querySelector(".list-item");
        await expect(item).toBeInTheDocument();
        await expect(item).toHaveAttribute("role", "button");
        await expect(item).toHaveAttribute("tabindex", "0");
        // заголовок по умолчанию рендерится через UITitle c size=6
        const heading = canvas.getByRole("heading", {
            level: 6,
            name: "Элемент",
        });
        await expect(heading).toHaveClass("title");
        await expect(heading).toHaveClass("is-6");
        // описание — обычная строка внутри .list-item-description
        const description = canvasElement.querySelector(
            ".list-item-description"
        );
        await expect(description).toHaveTextContent("Описание элемента");
        // без actions/links блок управления не рендерится
        await expect(
            canvasElement.querySelector(".list-item-controls")
        ).toBeNull();
    }}
/>

<Story
    name="Click"
    args={{
        title: "Элемент",
        value: { id: 1 },
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvasElement.querySelector(".list-item"));
        await expect(args.onclick).toHaveBeenCalledTimes(1);
        await expect(args.onclick).toHaveBeenCalledWith({ id: 1 });
    }}
/>

<Story
    name="Enter Key"
    args={{
        title: "Элемент",
        value: { id: 1 },
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const item = canvasElement.querySelector(".list-item");
        await fireEvent.keyUp(item, { key: "Enter" });
        await expect(args.onclick).toHaveBeenCalledTimes(1);
        await expect(args.onclick).toHaveBeenCalledWith({ id: 1 });
        // другие клавиши игнорируются
        await fireEvent.keyUp(item, { key: "a" });
        await expect(args.onclick).toHaveBeenCalledTimes(1);
    }}
/>

<Story
    name="Click Content"
    args={{
        title: "Элемент",
        description: "Описание элемента",
        value: { id: 1 },
        onclick: fn(),
        onclickContent: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvasElement.querySelector(".list-item-content"));
        await expect(args.onclickContent).toHaveBeenCalledTimes(1);
        await expect(args.onclickContent).toHaveBeenCalledWith({ id: 1 });
        // клик по контенту всплывает до корня: обработчик вызывается дважды
        await expect(args.onclick).toHaveBeenCalledTimes(2);
    }}
/>

<Story
    name="Click Title"
    args={{
        title: "Элемент",
        description: "Описание элемента",
        value: { id: 1 },
        onclick: fn(),
        onclickContent: fn(),
        onclickTitle: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvasElement.querySelector(".list-item-title"));
        await expect(args.onclickTitle).toHaveBeenCalledTimes(1);
        await expect(args.onclickTitle).toHaveBeenCalledWith({ id: 1 });
        // клик по заголовку всплывает через контент до корня
        await expect(args.onclickContent).toHaveBeenCalledTimes(1);
        await expect(args.onclick).toHaveBeenCalledTimes(3);
    }}
/>

<Story
    name="Click Description"
    args={{
        title: "Элемент",
        description: "Описание элемента",
        value: { id: 1 },
        onclick: fn(),
        onclickContent: fn(),
        onclickDescription: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(
            canvasElement.querySelector(".list-item-description")
        );
        await expect(args.onclickDescription).toHaveBeenCalledTimes(1);
        await expect(args.onclickDescription).toHaveBeenCalledWith({ id: 1 });
        // клик по описанию всплывает через контент до корня
        await expect(args.onclickContent).toHaveBeenCalledTimes(1);
        await expect(args.onclick).toHaveBeenCalledTimes(3);
    }}
/>

<Story
    name="With Image"
    args={{
        title: "Элемент",
        image: "https://example.com/image.png",
        value: { id: 1 },
        onclick: fn(),
        onclickImage: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // картинка по умолчанию — figure.image.is-64x64 с img.is-rounded
        const figure = canvasElement.querySelector(".list-item-image figure");
        await expect(figure).toHaveClass("image");
        await expect(figure).toHaveClass("is-64x64");
        const img = canvasElement.querySelector(".list-item-image img");
        await expect(img).toHaveClass("is-rounded");
        await expect(img).toHaveAttribute("src", "https://example.com/image.png");
        await expect(img).toHaveAttribute("alt", "Элемент");
        // клик по картинке всплывает до корня
        await userEvent.click(canvasElement.querySelector(".list-item-image"));
        await expect(args.onclickImage).toHaveBeenCalledTimes(1);
        await expect(args.onclickImage).toHaveBeenCalledWith({ id: 1 });
        await expect(args.onclick).toHaveBeenCalledTimes(2);
    }}
/>

<Story
    name="With Actions"
    args={{
        title: "Элемент",
        value: { id: 1 },
        actions: [{ title: "Действие", action: fn() }],
        onclick: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const controls = canvasElement.querySelector(".list-item-controls");
        await expect(controls).toBeInTheDocument();
        const button = within(controls).getByRole("button", {
            name: "Действие",
        });
        await userEvent.click(button);
        // действие получает значение элемента
        await expect(args.actions[0].action).toHaveBeenCalledTimes(1);
        await expect(args.actions[0].action).toHaveBeenCalledWith({ id: 1 });
        // кнопка останавливает всплытие, поэтому клик по корню не происходит
        await expect(args.onclick).not.toHaveBeenCalled();
    }}
/>

<Story
    name="First Item"
    args={{
        title: "Первый",
        value: { id: 1 },
        index: 0,
        first: true,
        last: false,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const item = canvasElement.querySelector(".list-item");
        await expect(item).toHaveClass("list-item-first");
        await expect(item).toHaveClass("list-item-at-0");
        await expect(item).toHaveClass("list-item-even");
        await expect(item).not.toHaveClass("list-item-last");
    }}
/>

<Story
    name="Last Item"
    args={{
        title: "Последний",
        value: { id: 2 },
        index: 1,
        first: false,
        last: true,
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const item = canvasElement.querySelector(".list-item");
        await expect(item).toHaveClass("list-item-last");
        await expect(item).toHaveClass("list-item-at-1");
        await expect(item).toHaveClass("list-item-odd");
        await expect(item).not.toHaveClass("list-item-first");
    }}
/>

<Story
    name="Custom Classes"
    args={{
        title: "Элемент",
        value: { id: 1 },
        classes: "my-item",
        commonClasses: "common-item",
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const item = canvasElement.querySelector(".list-item");
        await expect(item).toHaveClass("list-item");
        await expect(item).toHaveClass("my-item");
        await expect(item).toHaveClass("common-item");
    }}
/>

<Story
    name="Object Title"
    args={{
        // объект передаётся в titleComponent как spread-пропсы,
        // а titleComponentProps перекрывают его поля
        title: { title: "Объектный заголовок" },
        titleComponentProps: { size: 3 },
        value: { id: 1 },
    }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", {
            level: 3,
            name: "Объектный заголовок",
        });
        await expect(heading).toHaveClass("title");
        await expect(heading).toHaveClass("is-3");
    }}
/>
