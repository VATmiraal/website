<script lang="ts">
	/*
	 * The game "Van typmachine tot Heimdall". The markup below is the game's fixed skeleton;
	 * engine.js fills and drives it (canvas, panels, modals) and is started on mount only,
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

	let root: HTMLDivElement | undefined = $state();
	const view = createView();
	let game: IGameApi | undefined = $state();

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

<!-- Labels and headings are empty here on purpose: engine.js fills them in the player's language. -->
<!-- svelte-ignore a11y_consider_explicit_label, a11y_missing_content -->
<div class="vg" bind:this={root}>
	<GameBar {view} api={game} />
	<main class="wrap">
		<div class="stage">
			<canvas id="scene" width="320" height="180" tabindex="0"></canvas>
			<div class="ban" id="ban" role="status">
				<span id="banT"></span><button id="banB" hidden></button>
			</div>
			<div class="hint" id="hint"></div>
			<div class="ov" id="ovIntro">
				<p class="k" id="iK"></p>
				<h2 id="iH"></h2>
				<p id="iP"></p>
				<button class="btn" id="bStart"></button>
				<div class="jump">
					<span id="jumpL"></span><button data-jump="2">2</button><button data-jump="3">3</button
					><button data-jump="4">4</button><button data-jump="5">5</button><button data-jump="6"
						>6</button
					>
				</div>
			</div>
			<div class="ov" id="ovEra">
				<p class="k" id="eK"></p>
				<h2 id="eH"></h2>
				<p id="eP"></p>
			</div>
		</div>
		<div class="panel">
			<Stats {view} />
			<ShopBar {view} api={game} />
			<div class="acts" id="acts">
				<button id="tap"
					><span id="lTap"></span><span class="keys" id="keys"></span><kbd class="kc kco">⌨</kbd
					></button
				>
				<div id="codes" hidden>
					<div class="inv" id="invBox">
						<span class="kick" id="lInv"></span><b id="invTxt"></b><span class="res" id="invRes"
						></span>
					</div>
					<div class="cbtns">
						<button data-c="n" id="cN"></button><button data-c="v" id="cV"></button><button
							data-c="eu"
							id="cE"
						></button><button data-c="rc" id="cR" hidden></button>
					</div>
				</div>
				<div id="todoW" hidden>
					<div class="inv" id="tdBox">
						<span class="kick" id="lTd"></span><b id="tdSup"></b><span class="verd" id="tdV"
						></span><span class="why" id="tdWhy"></span><span class="res" id="tdRes"></span>
					</div>
					<div class="cbtns two"><button id="bHandle"></button><button id="bForce"></button></div>
					<p class="rnote" id="tdN"></p>
				</div>
				<div id="evW" hidden>
					<div class="inv" id="evBox">
						<span class="kick" id="lEv"></span><b id="evTxt"></b><span class="agl" id="evAg"
						></span><span class="res" id="evRes"></span>
					</div>
					<div class="cbtns two"><button id="bEvOk"></button><button id="bEvBad"></button></div>
				</div>
				<div id="chk" hidden>
					<div class="inv" id="chkBox">
						<span class="kick" id="lChk"></span><b id="chkSup"></b><span class="agl" id="chkAg"
						></span><q id="chkWhy"></q><span class="res" id="chkRes"></span>
					</div>
					<div class="cbtns two"><button id="bOk"></button><button id="bBad"></button></div>
					<p class="rnote" id="chkN"></p>
				</div>
				<section class="card" id="rules" hidden>
					<p class="kick" id="lRules"></p>
					<div id="ruleRows"></div>
					<p class="rnote" id="rNote"></p>
				</section>
				<button id="fill" hidden
					><span id="lFill"></span><small id="vFill"></small><kbd class="kc kco">␣</kbd><i
						class="cd"
						id="fillCd"
					></i></button
				>
			</div>
			<UpgradeSheet {view} api={game} />
			<div class="foot"><span id="lNote"></span><button id="bReset"></button></div>
		</div>
	</main>
	<div class="modal" id="modal" role="dialog" aria-modal="true">
		<div class="sheet" id="sheet"></div>
	</div>
</div>
