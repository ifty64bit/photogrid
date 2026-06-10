<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children, data }: { children: Snippet; data: { authenticated: boolean } } = $props();
</script>

{#if !data.authenticated}
	{@render children()}
{:else}
	<div class="flex min-h-screen bg-canvas">
		<aside class="fixed left-0 top-0 flex h-full w-56 flex-col border-r border-border bg-surface">
			<div class="flex items-center gap-3 px-6 py-5">
				<span class="font-serif text-lg font-semibold text-ink">Photogrid</span>
				<span class="rounded bg-accent/15 px-2 py-0.5 font-mono text-xs text-accent">Admin</span>
			</div>

			<nav class="flex flex-1 flex-col gap-1 px-3 py-4">
				<a
					href="/admin"
					class="rounded-card px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
				>
					Dashboard
				</a>
				<a
					href="/admin/upload"
					class="rounded-card px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
				>
					Upload
				</a>
				<a
					href="/admin/photos"
					class="rounded-card px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
				>
					Photos
				</a>
				<a
					href="/admin/categories"
					class="rounded-card px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
				>
					Categories
				</a>
			</nav>

			<div class="border-t border-border px-3 py-4">
				<a href="/admin/logout" class="rounded-card block px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-canvas hover:text-ink">
					Sign out
				</a>
			</div>
		</aside>

		<main class="ml-56 flex-1 p-8">
			{@render children()}
		</main>
	</div>
{/if}
