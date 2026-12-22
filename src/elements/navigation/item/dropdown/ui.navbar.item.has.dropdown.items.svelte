<script>
    import UINavbarItem from "../ui.navbar.item.svelte";

    let { items, children } = $props();
</script>

{#if items && items.length}
    {#each items as item (item.id)}
        <UINavbarItem {item}></UINavbarItem>
    {/each}
{:else}
    {@render children?.()}
{/if}
