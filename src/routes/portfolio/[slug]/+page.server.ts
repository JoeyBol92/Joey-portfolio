import { getPortfolioItem } from '#lib/data.server.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return {
		portfolio: await getPortfolioItem(params.slug)
	};
};
