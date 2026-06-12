import { fail, redirect, error } from '@sveltejs/kit';
import { getCategoryById, updateCategory, getCategoryBySlug } from '$lib/server/db/queries';
import type { PageServerLoad, Actions } from './$types';

function slugify(name: string): string {
	return name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export const load: PageServerLoad = async ({ params }) => {
	const category = await getCategoryById(params.id);

	if (!category) {
		error(404, 'Category not found');
	}

	return { category };
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const data = await request.formData();
		const name = data.get('name')?.toString().trim();
		const slugInput = data.get('slug')?.toString().trim();

		if (!name) {
			return fail(400, { error: 'Name is required', name: '', slug: slugInput ?? '' });
		}

		const slug = slugInput || slugify(name);

		if (!slug) {
			return fail(400, { error: 'Slug could not be generated', name, slug: '' });
		}

		const existing = await getCategoryBySlug(slug);
		if (existing && existing.id !== params.id) {
			return fail(400, { error: 'A category with this slug already exists', name, slug });
		}

		await updateCategory(params.id, { name, slug });

		redirect(303, '/admin/categories');
	}
};
