import type { SessionOptions, IronSession } from 'iron-session';
import type { Cookies } from '@sveltejs/kit';
import { SESSION_SECRET, ADMIN_PASSWORD } from '$env/static/private';

if (!SESSION_SECRET || SESSION_SECRET.length < 32) {
	throw new Error(
		'SESSION_SECRET must be set in .env with at least 32 characters. Run: openssl rand -base64 32'
	);
}

export interface SessionData {
	authenticated: boolean;
}

export const sessionOptions: SessionOptions = {
	cookieName: 'photogrid-session',
	password: SESSION_SECRET,
	cookieOptions: {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: undefined,
		secure: false
	}
};

export function verifyPassword(password: string): boolean {
	return password === ADMIN_PASSWORD;
}

export function toCookieStore(cookies: Cookies) {
	return {
		get(name: string) {
			const value = cookies.get(name);
			return value ? { name, value } : undefined;
		},
		set(nameOrOpts: string | { name: string; value: string }, value?: string, opts?: Record<string, unknown>) {
			if (typeof nameOrOpts === 'string') {
				cookies.set(nameOrOpts, value as string, opts as never);
			} else {
				cookies.set(nameOrOpts.name, nameOrOpts.value, opts as never);
			}
		}
	};
}
