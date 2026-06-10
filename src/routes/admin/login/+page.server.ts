import { fail, redirect } from '@sveltejs/kit';
import { verifyPassword } from '$lib/server/auth';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const data = await request.formData();
		const password = data.get('password')?.toString() ?? '';

		if (!verifyPassword(password)) {
			return fail(401, { error: 'Invalid password' });
		}

		locals.session.authenticated = true;
		await locals.session.save();

		redirect(303, '/admin');
	}
};
