<script lang="ts">
	import { tr } from '$lib/translation/i18n';
	import Seo from '$lib/components/Seo.svelte';
	import Game from '$lib/game/Game.svelte';
	import { SITE_URL } from '$lib/site';

	let hp = $derived(tr().heimdall.page);
</script>

<Seo
	title={`${hp.gameName} — VATmiraal`}
	description={hp.gameSub}
	image={`${SITE_URL}/heimdall/game/og.png`}
/>

<Game />
