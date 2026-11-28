<script lang="ts">
	import type { IGameApi, IGameView } from './view.svelte';

	let { view, api }: { view: IGameView; api: IGameApi | undefined } = $props();

	// Typing and choosing a code act on press, not on release: it feels like a keyboard.
	function press(e: PointerEvent, fn: () => void) {
		e.preventDefault();
		fn();
	}
	function fillDown(e: PointerEvent) {
		e.preventDefault();
		try {
			(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		} catch {
			// no pointer capture (old browser): the window-wide release still ends the hold
		}
		api?.fillDown();
	}
</script>

{#snippet key(k: string)}
	{#if view.keys && k}<kbd class="kc">{k}</kbd>{/if}
{/snippet}

<div class="acts" id="acts" class:two={view.acts.two} class:evon={view.acts.evon}>
	<button
		id="tap"
		hidden={!view.tap.shown}
		disabled={view.tap.disabled}
		onpointerdown={(e) => press(e, () => api?.tap())}
	>
		<span>{view.tap.label}</span>
		<span class="keys">
			{#each { length: view.tap.dots }, i (i)}<i class:on={i < view.tap.on}></i>{/each}
		</span>
		{#if view.keys}<kbd class="kc">⌨</kbd>{/if}
	</button>

	<div id="codes" hidden={!view.codes.shown}>
		<div class="inv" class:ok={view.codes.tone === 'ok'} class:bad={view.codes.tone === 'bad'}>
			<span class="kick">{view.codes.kick}</span><b>{view.codes.text}</b><span class="res"
				>{view.codes.res}</span
			>
		</div>
		<div class="cbtns c{view.codes.cols}">
			{#each view.codes.buttons as b (b.c)}
				<button
					data-c={b.c}
					hidden={b.hidden}
					disabled={b.disabled}
					class:hitok={b.hit === 'ok'}
					class:hitbad={b.hit === 'bad'}
					onpointerdown={(e) => press(e, () => api?.code(b.c))}
					>{b.label}{@render key(b.key)}</button
				>
			{/each}
		</div>
	</div>

	<div id="todoW" hidden={!view.todo.shown}>
		<div class="inv" class:ok={view.todo.tone === 'ok'} class:bad={view.todo.tone === 'bad'}>
			<span class="kick">{view.todo.kick}</span><b>{view.todo.sup}</b>
			<span class="verd {view.todo.verdictCls}" hidden={!view.todo.verdict}
				>{view.todo.verdict}</span
			>
			<span class="why">{view.todo.why}</span><span class="res">{view.todo.res}</span>
		</div>
		<div class="cbtns two">
			<button disabled={view.todo.disabled} onclick={() => api?.handle()}
				>{view.todo.handle}{@render key('1')}</button
			>
			<button disabled={view.todo.disabled} onclick={() => api?.force()}
				>{view.todo.force}{@render key('2')}</button
			>
		</div>
		<p class="rnote">{view.todo.note}</p>
	</div>

	<div id="evW" hidden={!view.ev.shown}>
		<div class="inv" class:ok={view.ev.tone === 'ok'} class:bad={view.ev.tone === 'bad'}>
			<span class="kick">{view.ev.kick}</span><b>{view.ev.text}</b>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<span class="agl">{@html view.ev.agent}</span><span class="res">{view.ev.res}</span>
		</div>
		<div class="cbtns two">
			<button disabled={view.ev.disabled} onclick={() => api?.judgeEvent(true)}
				>{view.ev.ok}{@render key('3')}</button
			>
			<button disabled={view.ev.disabled} onclick={() => api?.judgeEvent(false)}
				>{view.ev.bad}{@render key('4')}</button
			>
		</div>
	</div>

	<div id="chk" hidden={!view.chk.shown}>
		<div class="inv" class:ok={view.chk.tone === 'ok'} class:bad={view.chk.tone === 'bad'}>
			<span class="kick">{view.chk.kick}</span><b>{view.chk.sup}</b>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<span class="agl">{@html view.chk.agent}</span><q>{view.chk.why}</q><span class="res"
				>{view.chk.res}</span
			>
		</div>
		<div class="cbtns two">
			<button disabled={view.chk.disabled} onclick={() => api?.judge(true)}
				>{view.chk.ok}{@render key('1')}</button
			>
			<button disabled={view.chk.disabled} onclick={() => api?.judge(false)}
				>{view.chk.bad}{@render key('2')}</button
			>
		</div>
		<p class="rnote">{view.chk.note}</p>
	</div>

	<section class="card" id="rules" hidden={!view.rules.shown}>
		<p class="kick">{view.rules.kick}</p>
		<div>
			{#each view.rules.rows as r (r.cat)}
				<div class="rrow" class:badrule={r.bad}>
					<span>{r.label}</span>
					<div class="seg">
						{#each r.options as o (o.k)}
							<button class:on={o.on} onclick={() => api?.rule(r.cat, o.k)}>{o.label}</button>
						{/each}
					</div>
				</div>
			{/each}
		</div>
		<p class="rnote">{view.rules.note}</p>
	</section>

	<button
		id="fill"
		hidden={!view.fill.shown}
		disabled={view.fill.disabled}
		class:on={view.fill.on}
		onpointerdown={fillDown}
		onpointerup={() => api?.fillUp()}
		onpointercancel={() => api?.fillUp()}
		onlostpointercapture={() => api?.fillUp()}
		oncontextmenu={(e) => e.preventDefault()}
	>
		<span>{view.fill.label}</span><small>{view.fill.sub}</small>{#if view.keys}<kbd class="kc"
				>␣</kbd
			>{/if}
		<!-- the cooldown bar: an SVG, since the site's CSP allows no inline styles -->
		<svg class="cd" viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden="true"
			><rect width={view.fill.cd} height="1" /></svg
		>
	</button>
</div>
