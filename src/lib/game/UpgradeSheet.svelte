<script lang="ts">
	import type { IGameApi, IGameView } from './view.svelte';

	let { view, api }: { view: IGameView; api: IGameApi | undefined } = $props();
</script>

<section class="card" id="upsCard" aria-label={view.shopLabel}>
	<div class="shopHd">
		<p class="kick">{view.shopLabel}</p>
		<span id="lPause">{view.pausedLabel}</span>
		<button id="bShopX" aria-label="✕" onclick={() => api?.shop(false)}
			>✕<kbd class="kc kco">Esc</kbd></button
		>
	</div>
	<div class="ups">
		{#each view.ups as u (u.id)}
			<button
				class="up"
				class:new={u.isNew}
				class:fresh={u.fresh}
				disabled={u.disabled}
				onclick={() => api?.buy(u.id)}
			>
				<span class="n">{u.name}<em>{u.count}</em></span>
				<span class="c">{u.cost}</span>
				<span class="d">{u.desc}</span>
				<span class="fx"><i>{u.fx}</i></span>
			</button>
		{/each}
		{#if view.owned.length}
			<div class="owned">
				<span class="ok">{view.boughtLabel}</span>
				{#each view.owned as o (o.id)}<span class="chip">{o.label}</span>{/each}
			</div>
		{/if}
	</div>
</section>
<button id="shopBg" aria-label="✕" tabindex="-1" onclick={() => api?.shop(false)}></button>
