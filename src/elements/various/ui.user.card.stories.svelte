<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, waitFor } from "storybook/test";

    import UIUserCard from "./ui.user.card.svelte";

    // собственное свойство защищает функцию от подмены обёрткой
    // в инструментарии интеракций Storybook при сравнении через toBe
    const customHandler = Object.assign(() => {}, { marker: true });

    const { Story } = defineMeta({
        title: "Elements/Various/UIUserCard",
        component: UIUserCard,
        tags: ["autodocs"],
    });
</script>

<Story
    name="Default"
    play={async ({ canvasElement }) => {
        const card = canvasElement.querySelector("#usercard-userCard");
        await expect(card).toBeInTheDocument();
        await expect(card).toHaveClass("media");
        const img = card.querySelector("img");
        await expect(img).toHaveAttribute(
            "src",
            "https://bulma.io/images/placeholders/32x32.png"
        );
        await expect(img).toHaveAttribute("alt", "John Doe");
        const paragraph = card.querySelector(".media-content .content p");
        await expect(paragraph).toHaveTextContent("John Doe");
        await expect(paragraph).toHaveTextContent("@");
        await expect(paragraph).toHaveTextContent("admin");
    }}
/>

<Story
    name="Custom Props"
    args={{
        id: "my-card",
        username: "Jane Roe",
        role: "editor",
        image: "https://example.com/avatar.png",
    }}
    play={async ({ canvasElement }) => {
        const card = canvasElement.querySelector("#usercard-my-card");
        await expect(card).toBeInTheDocument();
        const img = card.querySelector("img");
        await expect(img).toHaveAttribute(
            "src",
            "https://example.com/avatar.png"
        );
        await expect(img).toHaveAttribute("alt", "Jane Roe");
        const paragraph = card.querySelector(".media-content .content p");
        await expect(paragraph).toHaveTextContent("Jane Roe");
        await expect(paragraph).toHaveTextContent("editor");
    }}
/>

<Story
    name="Update Event"
    args={{ id: "my-card", register: fn(), events: {} }}
    play={async ({ canvasElement, args }) => {
        await waitFor(() => {
            expect(args.register).toHaveBeenCalledOnce();
        });
        const events = args.register.mock.calls[0][0];
        await expect(events).toHaveProperty("usercard-my-card:update");
        // обновление через событие меняет username
        events["usercard-my-card:update"]({ username: "New Name" });
        await waitFor(() => {
            const img = canvasElement.querySelector(
                "#usercard-my-card img"
            );
            expect(img).toHaveAttribute("alt", "New Name");
        });
        // role остался прежним
        await expect(
            canvasElement.querySelector("#usercard-my-card .media-content p")
        ).toHaveTextContent("admin");
    }}
/>

<Story
    name="Keeps Existing Handler"
    args={{
        id: "my-card",
        register: fn(),
        events: { "usercard-my-card:update": customHandler },
    }}
    play={async ({ args }) => {
        await waitFor(() => {
            expect(args.register).toHaveBeenCalledOnce();
        });
        const events = args.register.mock.calls[0][0];
        const received = events["usercard-my-card:update"];
        // существующий обработчик не перезаписан
        await expect(received).toBe(customHandler);
    }}
/>
