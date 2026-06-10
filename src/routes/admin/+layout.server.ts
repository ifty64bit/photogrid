import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	const authenticated = locals.session.authenticated;

	if (!authenticated && !url.pathname.startsWith('/admin/login')) {
		redirect(303, '/admin/login');
	}

	return { authenticated };
};
