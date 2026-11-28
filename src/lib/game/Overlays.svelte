<script lang="ts">
	import type { IGameApi, IGameView } from './view.svelte';

	let { view, api }: { view: IGameView; api: IGameApi | undefined } = $props();
	const jumps = [2, 3, 4, 5, 6];
</script>

<div class="ban" id="ban" role="status" class:show={view.banner.show} class:warn={view.banner.warn}>
	<!-- the game's own copy, with <b> for dates and amounts -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<span id="banT">{@html view.banner.html}</span>
	{#if view.banner.btn}
		<button id="banB" disabled={view.banner.btnDisabled} onclick={() => api?.bannerAction()}
			>{view.banner.btnLabel}</button
		>
	{/if}
</div>
<div class="hint" id="hint" class:show={view.hint.show}>{view.hint.text}</div>
<div class="ov" id="ovIntro" class:show={view.intro.show}>
	<p class="k">{view.intro.k}</p>
	<h2>{view.intro.h}</h2>
	<p>{view.intro.p}</p>
	<button class="btn" onclick={() => api?.start()}>{view.intro.start}</button>
	<div class="jump">
		<span>{view.intro.jump}</span>
		{#each jumps as n (n)}
			<button data-jump={n} title={view.intro.titles[n - 2]} onclick={() => api?.startAt(n)}
				>{n}</button
			>
		{/each}
	</div>
</div>
<div class="ov" id="ovEra" class:show={view.eraOv.show}>
	<p class="k">{view.eraOv.k}</p>
	<h2>{view.eraOv.h}</h2>
	<p>{view.eraOv.p}</p>
</div>
