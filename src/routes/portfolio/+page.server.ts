import { getPortfolioItems } from '#lib/data.server.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {
		portfolio: await getPortfolioItems()
	};
};
