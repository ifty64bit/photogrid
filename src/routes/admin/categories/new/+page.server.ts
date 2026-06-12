import { fail, redirect } from '@sveltejs/kit';
import { createCategory, getCategoryBySlug } from '$lib/server/db/queries';
import type { Actions } from './$types';

function slugify(name: string): string {
	return name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const name = data.get('name')?.toString().trim();
		const slugInput = data.get('slug')?.toString().trim();

		if (!name) {
			return fail(400, { error: 'Name is required', name: '', slug: '' });
		}

		const slug = slugInput || slugify(name);

		if (!slug) {
			return fail(400, { error: 'Slug could not be generated', name, slug: '' });
		}

		const existing = await getCategoryBySlug(slug);
		if (existing) {
			return fail(400, { error: 'A category with this slug already exists', name, slug });
		}

		const id = crypto.randomUUID();
		await createCategory({ id, name, slug });

		redirect(303, '/admin/categories');
	}
};
