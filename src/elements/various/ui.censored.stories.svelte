<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, userEvent, waitFor } from "storybook/test";

    import UICensored from "./ui.censored.svelte";

    const { Story } = defineMeta({
        title: "Elements/Various/UICensored",
        component: UICensored,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Hidden By Default"
    args={{ value: "secret" }}
    play={async ({ canvasElement }) => {
        // скрытое значение: контент пуст, класс-затемнение на месте
        const content = canvasElement.querySelector(".is-censored");
        await expect(content).toBeInTheDocument();
        await expect(content.textContent).toBe("");
        // иконка "показать" (глаз), иконка "скрыть" отсутствует
        await expect(canvasElement.querySelector(".fa-eye")).toBeInTheDocument();
        await expect(canvasElement.querySelector(".fa-eye-slash")).toBeNull();
        // иконка копирования
        await expect(canvasElement.querySelector(".fa-copy")).toBeInTheDocument();
    }}
/>

<Story
    name="Toggle Show"
    args={{ value: "secret" }}
    play={async ({ canvasElement }) => {
        await userEvent.click(canvasElement.querySelector(".fa-eye"));
        // после клика значение видно, иконка меняется на eye-slash
        await waitFor(() => {
            expect(canvasElement.querySelector(".fa-eye-slash")).toBeInTheDocument();
        });
        await expect(canvasElement.querySelector(".fa-eye")).toBeNull();
        await expect(canvasElement.querySelector(".is-censored")).toBeNull();
        const content = canvasElement.querySelector("span");
        await expect(content).toHaveTextContent("secret");
    }}
/>

<Story
    name="Shown Initially"
    args={{ value: "secret", hidden: false }}
    play={async ({ canvasElement }) => {
        const content = canvasElement.querySelector("span");
        await expect(content).toHaveTextContent("secret");
        await expect(canvasElement.querySelector(".fa-eye-slash")).toBeInTheDocument();
    }}
/>

<Story
    name="Not Showable"
    args={{ value: "secret", showable: false }}
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector(".fa-eye")).toBeNull();
        await expect(canvasElement.querySelector(".fa-eye-slash")).toBeNull();
        // копирование доступно
        await expect(canvasElement.querySelector(".fa-copy")).toBeInTheDocument();
    }}
/>

<Story
    name="Not Copiable"
    args={{ value: "secret", copiable: false }}
    play={async ({ canvasElement }) => {
        await expect(canvasElement.querySelector(".fa-copy")).toBeNull();
        // переключатель видимости на месте
        await expect(canvasElement.querySelector(".fa-eye")).toBeInTheDocument();
    }}
/>

<Story
    name="Max Length"
    args={{ value: "secret", maxLength: 30 }}
    play={async ({ canvasElement }) => {
        const content = canvasElement.querySelector(".is-censored");
        await expect(content.getAttribute("style")).toContain("width: 30rem");
    }}
/>
