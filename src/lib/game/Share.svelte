<script lang="ts">
	import type { IGameView } from './view.svelte';

	let { view, msg, heading }: { view: IGameView; msg: string; heading: string } = $props();

	// The phone's own share sheet, where there is one; this component only renders in the browser.
	const canNative = typeof navigator !== 'undefined' && 'share' in navigator;
	let copied = $state(false);

	let full = $derived(msg + ' ' + view.share.url);
	let links = $derived.by(() => {
		const e = encodeURIComponent,
			u = view.share.url;
		return [
			['LinkedIn', 'https://www.linkedin.com/feed/?shareActive=true&text=' + e(full)],
			['WhatsApp', 'https://wa.me/?text=' + e(full)],
			['Bluesky', 'https://bsky.app/intent/compose?text=' + e(full)],
			['X', 'https://x.com/intent/post?text=' + e(msg) + '&url=' + e(u)],
			[view.share.mail, 'mailto:?subject=' + e(view.share.title) + '&body=' + e(msg + '\n\n' + u)]
		];
	});

	function shareNative() {
		navigator.share({ title: view.share.title, text: msg, url: view.share.url }).catch(() => {});
	}

	async function copy() {
		let ok = false;
		try {
			await navigator.clipboard.writeText(full);
			ok = true;
		} catch {
			// older browsers: copy through a hidden text field
			const ta = document.createElement('textarea');
			ta.value = full;
			ta.style.position = 'fixed';
			ta.style.opacity = '0';
			document.body.appendChild(ta);
			ta.select();
			try {
				ok = document.execCommand('copy');
			} catch {
				ok = false;
			}
			ta.remove();
		}
		if (ok) {
			copied = true;
			setTimeout(() => (copied = false), 1800);
		}
	}
</script>

<div class="share">
	<p class="kick">{heading}</p>
	<div class="sh">
		{#if canNative}<button class="nat" onclick={shareNative}>{view.share.native}</button>{/if}
		{#each links as [name, href] (name)}
			<a {href} target="_blank" rel="noopener noreferrer">{name}</a>
		{/each}
		<button onclick={copy}>{copied ? '✓ ' : ''}{view.share.copy}</button>
	</div>
</div>
