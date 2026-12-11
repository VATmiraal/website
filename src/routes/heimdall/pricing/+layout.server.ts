import type { LayoutServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';
import { PRICING_ONLINE } from '$lib/pricing-online';
import { localeHref } from '$lib/translation/locale';

/**
 * While pricing is offline, send every /heimdall/pricing/* page to the Heimdall landing page.
 * Server load runs before the (config) universal load, so no pricing fetch happens.
 */
export const load: LayoutServerLoad = ({ locals }) => {
	if (!PRICING_ONLINE) {
		// 307: temporary, so links shared out there keep working once pricing is back.
		redirect(307, localeHref('/heimdall', locals.lang));
	}
};
