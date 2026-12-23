<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, waitFor } from "storybook/test";

    import UIBooleans from "./ui.booleans.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UIBooleans",
        component: UIBooleans,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Single Boolean"
    args={{ values: true }}
    play={async ({ canvasElement }) => {
        // _values заполняется в onMount — ждём появления разметки
        await waitFor(() => {
            expect(canvasElement.querySelectorAll(".tag")).toHaveLength(1);
        });
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveTextContent("not-node:booleans_true");
        await expect(tag).toHaveClass("is-success");
    }}
/>

<Story
    name="Array Of Booleans"
    args={{ values: [true, false] }}
    play={async ({ canvasElement }) => {
        await waitFor(() => {
            expect(canvasElement.querySelectorAll(".tag")).toHaveLength(2);
        });
        const [first, second] = canvasElement.querySelectorAll(".tag");
        await expect(first).toHaveTextContent("not-node:booleans_true");
        await expect(first).toHaveClass("is-success");
        await expect(second).toHaveTextContent("not-node:booleans_false");
        await expect(second).toHaveClass("is-danger");
    }}
/>

<Story
    name="Array Of Objects"
    args={{
        values: [
            { value: true, LC_TRUE: "custom-true" },
            { value: false, LC_FALSE: "custom-false" },
        ],
    }}
    play={async ({ canvasElement }) => {
        await waitFor(() => {
            expect(canvasElement.querySelectorAll(".tag")).toHaveLength(2);
        });
        const [first, second] = canvasElement.querySelectorAll(".tag");
        await expect(first).toHaveTextContent("custom-true");
        await expect(first).toHaveClass("is-success");
        await expect(second).toHaveTextContent("custom-false");
        await expect(second).toHaveClass("is-danger");
    }}
/>

<Story
    name="Inverted"
    args={{ values: [true], inverted: true }}
    play={async ({ canvasElement }) => {
        await waitFor(() => {
            expect(canvasElement.querySelectorAll(".tag")).toHaveLength(1);
        });
        const tag = canvasElement.querySelector(".tag");
        await expect(tag).toHaveTextContent("not-node:booleans_true");
        await expect(tag).toHaveClass("is-danger");
    }}
/>

<Story
    name="Empty"
    args={{ values: [] }}
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector(".tag")).toBeNull();
    }}
/>
