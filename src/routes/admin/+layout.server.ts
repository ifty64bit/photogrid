import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	if (!locals.session.authenticated && !url.pathname.startsWith('/admin/login')) {
		redirect(303, '/admin/login');
	}

	return {};
};
