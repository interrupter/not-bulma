<script module>
    import { createRawSnippet } from "svelte";

    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, userEvent, within } from "storybook/test";

    import UIOverlay from "./ui.overlay.svelte";

    const { Story } = defineMeta({
        title: "Elements/Modal/UIOverlay",
        component: UIOverlay,
        tags: ["autodocs"],
    });

    const overlayContent = createRawSnippet(() => ({
        render: () => `<p data-testid="overlay-content">Overlay content</p>`,
    }));
</script>

<Story
    name="Overlay"
    args={{ show: true, closeButton: true, children: overlayContent }}
/>

<Story
    name="Close Button"
    args={{ show: true, closeButton: true, onreject: fn() }}
    play={async ({ canvasElement, args }) => {
        // У кнопки закрытия оверлея нет доступного имени,
        // выбираем её по классу Bulma
        const closeButton = canvasElement.querySelector("button.delete");
        await expect(closeButton).toBeInTheDocument();
        await userEvent.click(closeButton);
        await expect(args.onreject).toHaveBeenCalledWith({});
    }}
/>

<Story
    name="Close On Click"
    args={{ show: true, closeButton: false, closeOnClick: true, onreject: fn() }}
    play={async ({ canvasElement, args }) => {
        const overlay = canvasElement.querySelector(".is-overlay");
        await expect(overlay).toBeInTheDocument();
        // Клик по фону оверлея закрывает его через onreject
        await userEvent.click(overlay);
        await expect(args.onreject).toHaveBeenCalledWith({});
    }}
/>

<Story
    name="Click Inside Doesn't Close"
    args={{
        show: true,
        closeButton: false,
        closeOnClick: true,
        onreject: fn(),
        children: overlayContent,
    }}
    play={async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        // Клик по содержимому оверлея не должен его закрывать:
        // закрывает только клик по самому фону
        await userEvent.click(canvas.getByTestId("overlay-content"));
        await expect(args.onreject).not.toHaveBeenCalled();
    }}
/>

<Story
    name="Hidden"
    args={{ show: false }}
    play={async ({ canvasElement }) => {
        await expect(
            canvasElement.querySelector(".is-overlay"),
        ).not.toBeInTheDocument();
    }}
/>

<Story
    name="Without Close Button"
    args={{ show: true, closeButton: false, children: overlayContent }}
    play={async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByTestId("overlay-content")).toBeInTheDocument();
        await expect(
            canvasElement.querySelector("button.delete"),
        ).not.toBeInTheDocument();
    }}
/>
