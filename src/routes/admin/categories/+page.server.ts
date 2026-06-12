import { fail } from '@sveltejs/kit';
import { getAllCategories, deleteCategory, getCategoryCounts } from '$lib/server/db/queries';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async () => {
	const categories = await getAllCategories();
	const counts = await getCategoryCounts();

	const withCounts = categories.map((cat) => {
		const found = counts.find((c) => c.slug === cat.slug);
		return { ...cat, count: found?.count ?? 0 };
	});

	return { categories: withCounts };
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id')?.toString();

		if (!id) {
			return fail(400, { error: 'Category ID is required' });
		}

		await deleteCategory(id);
	}
};
