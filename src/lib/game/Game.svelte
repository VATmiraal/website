<script lang="ts">
	/*
	 * The game "Van typmachine tot Heimdall". The markup below is the game's fixed skeleton;
	 * engine.ts fills and drives it (canvas, panels, modals) and is started on mount only,
	 * because it needs the browser (canvas, audio, localStorage).
	 */
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import './game.css';
	import { createView, type IGameApi } from './view.svelte';
	import GameBar from './GameBar.svelte';
	import Stats from './Stats.svelte';
	import ShopBar from './ShopBar.svelte';
	import UpgradeSheet from './UpgradeSheet.svelte';
	import Overlays from './Overlays.svelte';
	import Actions from './Actions.svelte';
	import Modal from './Modal.svelte';
	import Floats from './Floats.svelte';

	let root: HTMLDivElement | undefined = $state();
	const view = createView();
	let game: IGameApi | undefined = $state();
	let dockMark: HTMLDivElement | undefined = $state();
	// Phones: the invest bar floats at the bottom of the screen while the game fills it, and docks
	// at the foot of the game once you scroll past it, so it never floats over the site footer.
	let docked = $state(false);

	// On phones the whole game fits one screen: the site header gets slimmer on this page only.
	onMount(() => {
		const mq = matchMedia('(max-width: 600px)');
		const html = document.documentElement;
		const apply = () =>
			mq.matches
				? html.style.setProperty('--header-height', '56px')
				: html.style.removeProperty('--header-height');
		apply();
		mq.addEventListener('change', apply);
		return () => {
			mq.removeEventListener('change', apply);
			html.style.removeProperty('--header-height');
		};
	});

	onMount(() => {
		if (!dockMark) return;
		const io = new IntersectionObserver(([e]) => {
			docked = e.isIntersecting || e.boundingClientRect.top < 0;
		});
		io.observe(dockMark);
		return () => io.disconnect();
	});

	onMount(() => {
		let cancelled = false;
		import('./engine').then(({ createGame }) => {
			if (cancelled || !root) return;
			game = createGame(root, {
				lang: page.data.lang,
				test: page.url.searchParams.has('test'),
				view
			});
		});
		return () => {
			cancelled = true;
			game?.destroy();
			game = undefined;
		};
	});

	// The site's language switch navigates to /<lang>/heimdall/game: follow it in place.
	afterNavigate(() => game?.setLang(page.data.lang));
</script>

<div class="vg" class:docked bind:this={root}>
	<GameBar {view} api={game} />
	<main class="wrap">
		<div class="stage">
			<!-- the pixel scene: drawn by the engine -->
			<canvas id="scene" width="320" height="180" tabindex="0" aria-label={view.sceneLabel}
			></canvas>
			<Overlays {view} api={game} />
		</div>
		<div class="panel">
			<Stats {view} />
			<ShopBar {view} api={game} />
			<Actions {view} api={game} />
			<UpgradeSheet {view} api={game} />
			<div class="foot">
				<span>{view.foot.note}</span><button onclick={() => game?.reset()}>{view.foot.reset}</button
				>
			</div>
		</div>
	</main>
	<Modal {view} api={game} />
	<Floats {view} />
	<div class="dockMark" bind:this={dockMark} aria-hidden="true"></div>
</div>
