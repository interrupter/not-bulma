<script module>
    import { defineMeta } from "@storybook/svelte-vite";
    import { expect, fn, waitFor, within } from "storybook/test";

    import UISelectFromModel from "./ui.select.from.model.svelte";

    const { Story } = defineMeta({
        title: "Elements/Input/UISelectFromModel",
        component: UISelectFromModel,
        tags: ["autodocs"],
    });

    const RESULTS = [
        { _id: 1, title: "Alpha option" },
        { _id: 2, title: "Beta option" },
    ];
</script>

<Story
    name="Disabled while model arguments are missing"
    args={{}}
    play={async ({ canvasElement }) => {
        const wrapper = canvasElement.querySelector(".select");
        await expect(wrapper).toHaveClass("is-loading");
        const select = canvasElement.querySelector("select");
        await expect(select).toBeDisabled();
        await expect(canvasElement.querySelectorAll("option")).toHaveLength(1);
    }}
/>

<Story
    name="Loads options through injected api"
    args={{
        modelName: "users",
        actionName: "list",
        apiModelGetter: fn(() => ({})),
        apiRequest: fn(async () => ({ result: RESULTS })),
    }}
    play={async ({ canvasElement, args }) => {
        await waitFor(() => {
            expect(canvasElement.querySelectorAll("option")).toHaveLength(3);
        });
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole("option", { name: "Alpha option" }),
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole("option", { name: "Beta option" }),
        ).toBeInTheDocument();
        const wrapper = canvasElement.querySelector(".select");
        await expect(wrapper).not.toHaveClass("is-loading");
        await expect(args.apiModelGetter).toHaveBeenCalledWith(
            "users",
            {},
            {},
            {},
            undefined,
        );
        await expect(args.apiRequest).toHaveBeenCalledWith({}, "list");
    }}
/>

<Story
    name="Reports errors and stays disabled"
    args={{
        modelName: "users",
        actionName: "list",
        apiModelGetter: fn(() => ({})),
        apiRequest: fn(async () => ({ status: "error", errors: ["boom"] })),
        onerror: fn(),
    }}
    play={async ({ canvasElement, args }) => {
        await waitFor(() => {
            expect(args.onerror).toHaveBeenCalledWith(["boom"]);
        });
        const select = canvasElement.querySelector("select");
        await expect(select).toBeDisabled();
        await expect(canvasElement.querySelector(".select")).toHaveClass(
            "is-loading",
        );
    }}
/>