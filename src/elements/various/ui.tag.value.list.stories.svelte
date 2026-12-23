<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UITagValueList from "./ui.tag.value.list.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UITagValueList",
        component: UITagValueList,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Empty"
    args={{ value: [] }}
    play={async ({ canvasElement }) => {
        // пустой список не рендерит вообще ничего
        await expect(canvasElement.querySelector(".field")).toBeNull();
        await expect(canvasElement.textContent.trim()).toBe("");
    }}
/>

<Story
    name="Renders List Of Values"
    args={{
        value: [
            {
                title: { title: "tag.a", color: "info" },
                value: { title: "val.a", color: "primary" },
            },
            { title: { title: "tag.b", color: "danger" } },
        ],
    }}
    play={async ({ canvasElement }) => {
        const field = canvasElement.querySelector(".field");
        await expect(field).toBeInTheDocument();
        await expect(field).toHaveClass("is-grouped");
        await expect(field).toHaveClass("is-grouped-multiline");
        // по одному control-обёртке на каждый элемент списка
        await expect(field.querySelectorAll(":scope > .control")).toHaveLength(2);
        // у каждого элемента свой контейнер tags
        const wrappers = field.querySelectorAll(".tags");
        await expect(wrappers).toHaveLength(2);
        const [first, second] = wrappers;
        const firstTags = first.querySelectorAll(".tag");
        await expect(firstTags).toHaveLength(2);
        await expect(firstTags[0]).toHaveTextContent("tag.a");
        await expect(firstTags[0]).toHaveClass("is-info");
        await expect(firstTags[1]).toHaveTextContent("val.a");
        await expect(firstTags[1]).toHaveClass("is-primary");
        const secondTags = second.querySelectorAll(".tag");
        await expect(secondTags).toHaveLength(1);
        await expect(secondTags[0]).toHaveTextContent("tag.b");
        await expect(secondTags[0]).toHaveClass("is-danger");
    }}
/>

<Story
    name="Single Item With Actions"
    args={{
        value: [
            {
                title: { title: "my.tag" },
                actions: [{ title: "Action A", value: "a" }],
            },
        ],
    }}
    play={async ({ canvas }) => {
        // действия рендерятся внутри контейнера элемента списка
        await expect(
            canvas.getByRole("button", { name: "Action A" })
        ).toBeInTheDocument();
    }}
/>

<Story
    name="Custom Ids Per Item"
    args={{
        value: [
            { id: "item-a", title: { title: "tag.a" } },
            { id: "item-b", title: { title: "tag.b" } },
        ],
    }}
    play={async ({ canvasElement }) => {
        // у каждого элемента списка может быть свой id
        await expect(canvasElement.querySelector("#item-a")).toBeInTheDocument();
        await expect(canvasElement.querySelector("#item-b")).toBeInTheDocument();
    }}
/>

<Story
    name="Readonly Item Hides Actions"
    args={{
        value: [
            {
                title: { title: "my.tag" },
                actions: [{ title: "Action A", value: "a" }],
                readonly: true,
            },
        ],
    }}
    play={async ({ canvas }) => {
        await expect(canvas.queryAllByRole("button")).toHaveLength(0);
    }}
/>