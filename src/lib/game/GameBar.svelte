<script lang="ts">
	import type { IGameApi, IGameView } from './view.svelte';
	import Share from './Share.svelte';

	let { view, api }: { view: IGameView; api: IGameApi | undefined } = $props();

	let shareOpen = $state(false);
	// On phones the system share sheet; elsewhere a small panel with the share links.
	function share(e: MouseEvent) {
		e.stopPropagation();
		if ('share' in navigator) {
			navigator
				.share({ title: view.share.title, text: view.share.game, url: view.share.url })
				.catch(() => {});
		} else shareOpen = !shareOpen;
	}
</script>

<svelte:window onclick={() => (shareOpen = false)} />

<div class="top">
	<h1>{view.title}</h1>
	<span class="chip">{view.era}</span>
	<div class="tb">
		<button
			id="bShare"
			class="ico"
			aria-haspopup="true"
			aria-expanded={shareOpen}
			aria-label={view.shareLabel}
			title={view.shareLabel}
			onclick={share}
		>
			<svg
				viewBox="0 0 24 24"
				width="18"
				height="18"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle
					cx="18"
					cy="19"
					r="3"
				/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg
			>
		</button>
		<button
			class="ico"
			class:off={!view.mus}
			aria-pressed={view.mus}
			aria-label={view.musLabel}
			title={view.musLabel}
			onclick={() => api?.toggleMusic()}
		>
			<svg
				viewBox="0 0 24 24"
				width="18"
				height="18"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle
					cx="18"
					cy="16"
					r="3"
				/>{#if !view.mus}<path d="m3 3 18 18" />{/if}</svg
			>
		</button>
		<button
			class="ico"
			class:off={!view.snd}
			aria-pressed={view.snd}
			aria-label={view.sndLabel}
			title={view.sndLabel}
			onclick={() => api?.toggleSound()}
		>
			<svg
				viewBox="0 0 24 24"
				width="18"
				height="18"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				><path d="M11 5 6 9H2v6h4l5 4V5z" />{#if view.snd}<path d="M15.5 8.5a5 5 0 0 1 0 7" /><path
						d="M19 5a10 10 0 0 1 0 14"
					/>{:else}<path d="m3 3 18 18" />{/if}</svg
			>
		</button>
		{#if shareOpen}
			<!-- clicks inside the panel must not close it -->
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div id="sharePop" onclick={(e) => e.stopPropagation()}>
				<Share {view} msg={view.share.game} heading={view.share.native} />
			</div>
		{/if}
	</div>
</div>
