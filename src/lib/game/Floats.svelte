<script lang="ts">
	import type { IGameView } from './view.svelte';

	let { view }: { view: IGameView } = $props();
</script>

<!-- "+€ 12", "+1 client": positioned at the stat or button they belong to (browser only) -->
{#each view.floats as f (f.id)}
	<div class="float" class:neg={f.neg} style:left="{f.x}px" style:top="{f.y}px">{f.text}</div>
{/each}
