import { getIronSession } from 'iron-session';
import { sessionOptions, toCookieStore } from '$lib/server/auth';
import type { SessionData } from '$lib/server/auth';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const session = await getIronSession<SessionData>(toCookieStore(event.cookies), sessionOptions);
	event.locals.session = session;

	return resolve(event);
};
