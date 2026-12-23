<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UITag from "./ui.tag.svelte";
    import UIIndicator from "./ui.indicator.svelte";
    import UIShowOneFromList from "./ui.show.one.from.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIShowOneFromList",
        component: UIShowOneFromList,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Finds Item By Id"
    args={{
        values: [
            { _id: "1", title: "First" },
            { _id: "2", title: "Second" },
        ],
        id: "2",
        UIComponent: UITag,
    }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toBeInTheDocument();
        await expect(tag).toHaveTextContent("Second");
        // это тег, а не индикатор-заглушка
        await expect(tag).not.toHaveClass("is-light");
    }}
/>

<Story
    name="Placeholder When Not Found"
    args={{
        values: [{ _id: "1", title: "First" }],
        id: "999",
        UIComponent: UITag,
        UIPlaceholder: UIIndicator,
    }}
    play={async ({ canvasElement }) => {
        // элемент не найден — рисуется заглушка (индикатор со статусом light)
        const placeholder = canvasElement.querySelector(".tag.is-light");
        await expect(placeholder).toBeInTheDocument();
    }}
/>

<Story
    name="Renders Nothing Without Placeholder"
    args={{
        values: [{ _id: "1", title: "First" }],
        id: "999",
        UIComponent: UITag,
    }}
    play={async ({ canvasElement }) => {
        // без заглушки остаётся только текстовый контент-якорь Svelte
        await expect(canvasElement.textContent.trim()).toBe("");
        await expect(canvasElement.querySelector("article, .tag")).toBeNull();
    }}
/>

<Story
    name="Custom Filter"
    args={{
        values: [
            { name: "a", title: "A" },
            { name: "b", title: "B" },
        ],
        id: "ignored",
        idFieldName: "name",
        filter: (value) => value.name === "b",
        UIComponent: UITag,
    }}
    play={async ({ canvasElement }) => {
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toBeInTheDocument();
        await expect(tag).toHaveTextContent("B");
    }}
/>

<Story
    name="No Id Uses Placeholder"
    args={{
        values: [{ _id: "1", title: "First" }],
        UIComponent: UITag,
        UIPlaceholder: UIIndicator,
    }}
    play={async ({ canvasElement }) => {
        // без id элемент не ищется — сразу заглушка
        const placeholder = canvasElement.querySelector(".tag.is-light");
        await expect(placeholder).toBeInTheDocument();
    }}
/>