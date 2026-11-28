<script lang="ts">
	import type { IGameApi, IGameView } from './view.svelte';

	let { view, api }: { view: IGameView; api: IGameApi | undefined } = $props();
</script>

<!-- re-created each time more upgrades become affordable, so its pop animation plays again -->
{#key view.shopPop}
	<button
		id="shopBar"
		class:can={view.shopCan}
		class:pop={view.shopPop > 0}
		hidden={!view.shopShown}
		onclick={() => api?.shop(true)}><b>{view.shopLabel}</b><span>{view.shopSub}</span></button
	>
{/key}
