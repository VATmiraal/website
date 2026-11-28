<script lang="ts">
	import type { ITimeline } from './view.svelte';

	let { tl }: { tl: ITimeline } = $props();
</script>

<div class="tl">
	<h3>{tl.title}</h3>
	<svg viewBox="0 0 {tl.w} {tl.h}" role="img" aria-label={tl.title}>
		<line class="base" x1={tl.base.x1} x2={tl.base.x2} y1={tl.base.y} y2={tl.base.y} />
		<path class="area" d={tl.area} />
		<path class="curve" d={tl.line} />
		{#each tl.marks as m (m.n)}
			<line class="mark" x1={m.x} x2={m.x} y1={m.y1} y2={m.y2} />
			<circle class="dot" cx={m.x} cy={m.cy} r="8" />
			<text class="num" x={m.x} y={m.ty} text-anchor="middle">{m.n}</text>
		{/each}
		{#each tl.ticks as t (t.label)}
			<text class="tick" x={t.x} y={t.y} text-anchor={t.anchor}>{t.label}</text>
		{/each}
		<text class="tick" x={tl.label.x} y={tl.label.y}>{tl.label.text}</text>
	</svg>
	<div class="lg">
		{#each tl.legend as l (l.n)}<span><b>{l.n} · {l.t}</b>{l.name}</span>{/each}
	</div>
</div>
