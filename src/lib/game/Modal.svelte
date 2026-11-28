<script lang="ts">
	import type { IGameApi, IGameView } from './view.svelte';
	import Share from './Share.svelte';
	import Timeline from './Timeline.svelte';

	let { view, api }: { view: IGameView; api: IGameApi | undefined } = $props();

	// Which era's timeline the end screen shows; the last era played comes first.
	let tlEra = $state(0);

	/** Put the keyboard focus on the first button that can be pressed. */
	function focusFirst(node: HTMLElement) {
		const f = node.querySelector<HTMLElement>('button:not([disabled])');
		if (f) setTimeout(() => f.focus(), 50);
	}
</script>

<div class="modal" id="modal" role="dialog" aria-modal="true" class:show={!!view.modal}>
	{#key view.modalSeq}
		{#if view.modal}
			{@const m = view.modal}
			<div class="sheet" id="sheet" use:focusFirst>
				<p class="kick">{m.kick}</p>
				<h2>{m.title}</h2>

				{#if m.kind === 'reviewAsk'}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<p>{@html m.p}</p>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<p class="who">{@html m.who}</p>
					<p class="have">{m.haveLabel}: <b>{m.have}</b></p>
					<div class="choices">
						{#each m.choices as c (c.i)}
							<button class="choice" disabled={c.disabled} onclick={() => api?.review(c.i)}
								><b>{c.name}</b><span>{c.desc}</span></button
							>
						{/each}
					</div>
				{:else if m.kind === 'reviewRes'}
					<div class="big">
						{#each m.big as b, i (i)}<div class:r={b.red}>
								<b>{b.value}</b><span>{b.label}</span>
							</div>{/each}
					</div>
					{#each m.notes as n, i (i)}
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						<p class:have={n.have}>{@html n.html}</p>
					{/each}
					{#if m.timeline}<Timeline tl={m.timeline} />{/if}
					<div class="row">
						<button class="btn" onclick={() => api?.act('next')}>{m.next}</button>
					</div>
				{:else if m.kind === 'choice'}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<p>{@html m.p}</p>
					<div class="choices" class:two={m.two}>
						{#each m.choices as c (c.id)}
							<button class="choice" disabled={c.disabled} onclick={() => api?.pick(m.pick, c.id)}>
								<b>{c.name}</b><span class="pr">{c.price}</span><span>{c.desc}</span>
								<dl>
									{#each c.specs as [k, v] (k)}<dt>{k}</dt>
										<dd>{v}</dd>{/each}
								</dl>
							</button>
						{/each}
					</div>
				{:else}
					{#each m.notes as n, i (i)}
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						<p class:have={n.have}>{@html n.html}</p>
					{/each}
					{#if m.table}
						<table class="fin">
							<thead
								><tr
									>{#each m.table.head as h (h)}<th>{h}</th>{/each}</tr
								></thead
							>
							<tbody>
								{#each m.table.rows as r (r.name)}
									<tr
										><td>{r.name}<small>{r.sub}</small></td><td>{r.rate}</td><td class:bad={r.bad}
											>{r.errors}</td
										><td class:okc={r.ok}>{r.why}</td></tr
									>
								{/each}
							</tbody>
						</table>
					{/if}
					<div class="big sm">
						{#each m.big as b, i (i)}<div class:r={b.red}>
								<b>{b.value}</b><span>{b.label}</span>
							</div>{/each}
					</div>
					{#if m.timelines.length}
						{@const shown =
							m.timelines.find((t) => t.era === tlEra) ?? m.timelines[m.timelines.length - 1]}
						<div class="tlt">
							<span>{m.tlLabel}</span>
							{#each m.timelines as t (t.era)}
								<button class:on={t === shown} title={t.eraName} onclick={() => (tlEra = t.era)}
									>{t.era}</button
								>
							{/each}
						</div>
						<Timeline tl={shown} />
					{/if}
					{#if m.brand}<p class="brand">{m.brand}</p>{/if}
					{#if m.small}<p class="small">{m.small}</p>{/if}
					{#if m.pilot}<a class="pilot" href={m.pilot.href}>{m.pilot.label}</a>{/if}
					{#if m.share}<Share {view} msg={m.share} heading={view.share.heading} />{/if}
					<div class="row">
						{#each m.buttons as b (b.act)}
							<button class="btn" class:ghost={b.ghost} onclick={() => api?.act(b.act)}
								>{b.label}</button
							>
						{/each}
					</div>
				{/if}
			</div>
		{/if}
	{/key}
</div>
