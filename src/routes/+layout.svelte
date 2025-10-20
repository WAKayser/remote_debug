<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import { prerender_test } from '$lib/test.remote';
    import { onMount } from 'svelte';

	let { children } = $props();

	onMount(async() => {
	    console.log(await prerender_test())
	})
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}
