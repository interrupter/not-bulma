<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, within } from "storybook/test";

    import UIListEmptyPlaceholder from "./ui.list.empty.placeholder.svelte";

    const { Story } = defineMeta({
        title: "Elements/List/UIListEmptyPlaceholder",
        component: UIListEmptyPlaceholder,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // LOCALE в тестах пуст, поэтому ключ отображается как есть
        const heading = canvas.getByRole("heading", {
            level: 4,
            name: "not-node:empty_list_placeholder",
        });
        await expect(heading).toHaveClass("title");
        await expect(heading).toHaveClass("is-4");
        await expect(heading).toHaveAttribute("style", "text-align: center;");
        // плейсхолдер пустого списка не содержит элементов списка
        await expect(
            canvasElement.querySelectorAll(".list-item")
        ).toHaveLength(0);
    }}
/>
