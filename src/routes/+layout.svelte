<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	{@render children()}
</main>

<style>
	@import '@guillaumemmm/marquedefabrique/dist/css/reset.css';
	@import '@guillaumemmm/marquedefabrique/dist/css/variables.css';
	@import '@guillaumemmm/marquedefabrique/dist/css/kit.css';

	@font-face {
		font-family: 'IBM Plex Sans';
		src: url('$lib/assets/fonts/IBMPlexSans-VariableFont_wdth,wght.woff2') format('woff2');
		font-weight: 100 900;
		font-style: normal;
		font-display: swap;
	}

	@font-face {
		font-family: 'IBM Plex Sans';
		src: url('$lib/assets/fonts/IBMPlexSans-Italic-VariableFont_wdth,wght.woff2') format('woff2');
		font-weight: 100 900;
		font-style: italic;
		font-display: swap;
	}

	@font-face {
		font-family: 'Playfair Display';
		src: url('$lib/assets/fonts/PlayfairDisplay-VariableFont_wght.woff2') format('woff2');
		font-weight: 100 900;
		font-style: normal;
		font-display: swap;
	}

	main {
		font-family: 'IBM Plex Sans', 'system-ui', 'Arial';
		line-height: 1.5;
	}
</style>
