<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect } from "storybook/test";

    import UITagValue from "./ui.tag.value.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UITagValue",
        component: UITagValue,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Title And Value"
    args={{
        title: { title: "my.tag", color: "info" },
        value: { title: "my.value", color: "primary" },
    }}
    play={async ({ canvas, canvasElement }) => {
        const wrapper = canvasElement.querySelector("#taggedValueId");
        await expect(wrapper).toBeInTheDocument();
        await expect(wrapper).toHaveClass("tags");
        await expect(wrapper).toHaveClass("has-addons");
        const [first, second] = wrapper.querySelectorAll(".tag");
        await expect(first).toHaveTextContent("my.tag");
        await expect(first).toHaveClass("is-info");
        await expect(second).toHaveTextContent("my.value");
        await expect(second).toHaveClass("is-primary");
    }}
/>

<Story
    name="Title Only"
    args={{ title: { title: "my.tag", color: "info" } }}
    play={async ({ canvasElement }) => {
        const wrapper = canvasElement.querySelector("#taggedValueId");
        await expect(wrapper.querySelectorAll(".tag")).toHaveLength(1);
        await expect(wrapper.querySelector(".tag")).toHaveTextContent("my.tag");
    }}
/>

<Story
    name="Value Only"
    args={{ value: { title: "my.value", color: "primary" } }}
    play={async ({ canvasElement }) => {
        const wrapper = canvasElement.querySelector("#taggedValueId");
        await expect(wrapper.querySelectorAll(".tag")).toHaveLength(1);
        await expect(wrapper.querySelector(".tag")).toHaveTextContent("my.value");
    }}
/>

<Story
    name="Empty"
    play={async ({ canvasElement }) => {
        const wrapper = canvasElement.querySelector("#taggedValueId");
        await expect(wrapper).toBeInTheDocument();
        await expect(wrapper.querySelectorAll(".tag")).toHaveLength(0);
    }}
/>

<Story
    name="Actions"
    args={{
        title: { title: "my.tag" },
        value: { title: "my.value" },
        actions: [
            { title: "Action A", value: "a" },
            { title: "Action B", value: "b" },
        ],
    }}
    play={async ({ canvas }) => {
        await expect(canvas.getByRole("button", { name: "Action A" })).toBeInTheDocument();
        await expect(canvas.getByRole("button", { name: "Action B" })).toBeInTheDocument();
    }}
/>

<Story
    name="Readonly Hides Actions"
    args={{
        title: { title: "my.tag" },
        actions: [{ title: "Action A", value: "a" }],
        readonly: true,
    }}
    play={async ({ canvas }) => {
        await expect(canvas.queryAllByRole("button")).toHaveLength(0);
    }}
/>

<Story
    name="Custom Id And Classes"
    args={{
        id: "my-tagged-value",
        title: { title: "my.tag" },
        classes: "mt-2",
    }}
    play={async ({ canvasElement }) => {
        const wrapper = canvasElement.querySelector("#my-tagged-value");
        await expect(wrapper).toBeInTheDocument();
        await expect(wrapper).toHaveClass("mt-2");
        await expect(canvasElement.querySelector("#taggedValueId")).toBeNull();
    }}
/>
