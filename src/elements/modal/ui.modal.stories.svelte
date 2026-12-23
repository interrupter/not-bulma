<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIModal from "./ui.modal.svelte";

    const { Story } = defineMeta({
        title: "Elements/Modal/UIModal",
        component: UIModal,
        tags: ["autodocs"],
    });

    const modalContent = createRawSnippet(() => ({
        render: () =>
            `<p data-testid="modal-content">Modal body content</p>`,
    }));
</script>

<Story
    name="Modal"
    args={{ show: true, title: "Edit profile", children: modalContent }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Edit profile")).toBeInTheDocument();
        await expect(canvas.getByTestId("modal-content")).toBeInTheDocument();
    }}
/>

<Story
    name="Hidden"
    args={{ show: false, title: "Edit profile" }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.queryByText("Edit profile"),
        ).not.toBeInTheDocument();
    }}
/>

<Story
    name="Loading"
    args={{ show: true, title: "Edit profile", loading: true }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // Паджлодер всегда присутствует в разметке,
        // активен он классом is-active
        const loader = canvas.getByText("Обработка").closest(".pageloader");
        await expect(loader).toHaveClass("is-active");
    }}
/>

<Story
    name="With Close Button"
    args={{
        show: true,
        title: "Edit profile",
        closeButton: { title: "Close", action: fn() },
        children: modalContent,
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Close" }));
        // Модальное окно само не закрывается: обработчик
        // передаётся потребителю через action кнопки
        await expect(args.closeButton.action).toHaveBeenCalled();
    }}
/>
