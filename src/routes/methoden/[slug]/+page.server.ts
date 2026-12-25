import { getMethode } from '#lib/data.server.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return {
		methoden: await getMethode(params.slug)
	};
};
