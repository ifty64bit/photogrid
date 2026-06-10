<script lang="ts">
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<svelte:head><title>Dashboard — Photogrid Admin</title></svelte:head>

<div>
	<h1 class="font-serif text-3xl font-semibold text-ink">Dashboard</h1>
	<p class="mt-1 text-ink-muted">Manage your photography portfolio</p>

	<div class="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
		<a href="/admin/photos" class="rounded-card border border-border bg-surface p-6 transition-colors hover:border-ink-muted">
			<span class="font-mono text-xs text-ink-muted uppercase tracking-wider">Photos</span>
			<p class="mt-2 font-serif text-4xl font-semibold text-ink">—</p>
			<p class="mt-1 text-sm text-ink-muted">Manage uploads</p>
		</a>

		<a href="/admin/categories" class="rounded-card border border-border bg-surface p-6 transition-colors hover:border-ink-muted">
			<span class="font-mono text-xs text-ink-muted uppercase tracking-wider">Categories</span>
			<p class="mt-2 font-serif text-4xl font-semibold text-ink">—</p>
			<p class="mt-1 text-sm text-ink-muted">Organize your work</p>
		</a>

		<a href="/admin/upload" class="rounded-card border border-border bg-surface p-6 transition-colors hover:border-ink-muted">
			<span class="font-mono text-xs text-ink-muted uppercase tracking-wider">Upload</span>
			<p class="mt-2 font-serif text-4xl font-semibold text-ink">+</p>
			<p class="mt-1 text-sm text-ink-muted">Add new photos</p>
		</a>
	</div>
</div>
