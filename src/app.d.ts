import type { IronSession } from 'iron-session';
import type { SessionData } from '$lib/server/auth';

declare global {
	namespace App {
		interface Locals {
			session: IronSession<SessionData>;
		}
	}
}

export {};
