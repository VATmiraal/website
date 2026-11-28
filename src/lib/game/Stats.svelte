<script lang="ts">
	import type { IGameView } from './view.svelte';

	let { view }: { view: IGameView } = $props();

	// Long amounts get a smaller size so the four columns keep their width.
	let hoursSize = $derived(view.hours.length > 12 ? 'l2' : view.hours.length > 9 ? 'l1' : '');
</script>

<!-- the ids are anchors for the floating "+€" and "+1 client" texts -->
<section class="card">
	<p class="kick" id="lGoal">{view.goalLabel}</p>
	<div class="goal"><b>{view.done}</b><span>{view.goal}</span></div>
	<!-- an SVG bar: no inline styles, which the site's CSP does not allow -->
	<svg class="meter" viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden="true"
		><rect width={view.meter} height="1" /></svg
	>
	<div class="stats">
		<div class="st">
			<b id="vHours" class={hoursSize}>{view.hours}</b><span>{view.hoursLabel}</span>
		</div>
		<div class="st"><b id="vCli">{view.clients}</b><span>{view.clientsLabel}</span></div>
		<div class="st"><b>{view.tray}</b><span>{view.trayLabel}</span></div>
		<div class="st"><b>{view.rate}</b><span>{view.rateLabel}</span></div>
	</div>
	<div class="fines"><span>{view.finesLabel}</span><b id="vFines">{view.fines}</b></div>
</section>
