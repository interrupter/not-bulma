<script>
    import UIButton from "./ui.button.svelte";

    /**
     * @typedef {Object} Props
     * @property {string} [title]
     * @property {boolean} [light]
     * @property {boolean} [loading]
     * @property {boolean} [raised]
     * @property {boolean} [outlined]
     * @property {boolean} [inverted]
     * @property {boolean} [rounded]
     * @property {boolean} [disabled]
     * @property {string} [state]
     * @property {string} [type]
     * @property {string} [color]
     * @property {string} [size]
     * @property {string} [classes]
     * @property {boolean} [icon]
     * @property {string} [iconSide]
     * @property {any} [uiOff]
     * @property {any} [uiOn]
     * @property {any} [action]
     * @property {any} value
     * @property {boolean} [selected]
     */

    /** @type {Props} */
    let {
        title = "",
        light = false,
        loading = false,
        raised = false,
        outlined = false,
        inverted = false,
        rounded = false,
        disabled = false,
        state: notState = "",
        type = "",
        color = "",
        size = "",
        classes = "",
        icon = false,
        iconSide = "right",
        uiOff = () => {
            return {
                color: "",
            };
        },
        onchange = () => {},
        onclick = () => {},
        uiOn = () => {
            return {
                color: "success",
            };
        },
        action = () => {
            return !selected;
        },
        value,
        selected = $bindable(false),
    } = $props();

    function onClick(event) {
        selected = action(event, value, selected);
        onclick({ value, selected });
        onChange();
    }

    function onChange() {
        onchange({
            value,
            selected,
        });
    }

    // uiOn/uiOff прокидываем через spread props, а не $set: $set не работает
    // с runes-компонентами (component_api_changed), класс is-success не применялся
    let uiProps = $derived(selected ? uiOn() : uiOff());
</script>

<UIButton
    {title}
    {light}
    {loading}
    {raised}
    {outlined}
    {inverted}
    {rounded}
    {disabled}
    state={notState}
    {type}
    {color}
    {...uiProps}
    {size}
    {classes}
    {icon}
    {iconSide}
    {value}
    onclick={onClick}
></UIButton>
