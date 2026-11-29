<script lang="ts">
	import { use } from '#lib/i18n.js';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { data, children } = $props();

	use(() => data);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="m-auto flex min-h-dvh max-w-3xl flex-col">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
