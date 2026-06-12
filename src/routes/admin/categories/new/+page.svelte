<script lang="ts">
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head><title>New Category — Photogrid Admin</title></svelte:head>

<div class="mx-auto max-w-lg">
	<div class="mb-8">
		<a href="/admin/categories" class="text-sm text-ink-muted transition-colors hover:text-ink"
			>&larr; Back to categories</a
		>
	</div>

	<h1 class="font-serif text-3xl font-semibold text-ink">New Category</h1>
	<p class="mt-1 text-ink-muted">Create a new category for your photos</p>

	<form method="post" class="mt-8 space-y-5">
		<div>
			<label for="name" class="block text-sm font-medium text-ink">Name</label>
			<input
				id="name"
				name="name"
				type="text"
				required
				value={form?.name ?? ''}
				class="mt-2 block w-full rounded-card border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-accent focus:outline-none"
				placeholder="Landscape, Portraits, etc."
			/>
		</div>

		<div>
			<label for="slug" class="block text-sm font-medium text-ink">Slug</label>
			<input
				id="slug"
				name="slug"
				type="text"
				value={form?.slug ?? ''}
				class="mt-2 block w-full rounded-card border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-accent focus:outline-none"
				placeholder="Auto-generated from name if left empty"
			/>
			<p class="mt-1 text-xs text-ink-muted">Used in URLs. Leave empty to auto-generate.</p>
		</div>

		{#if form?.error}
			<p
				class="rounded-card border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400"
			>
				{form.error}
			</p>
		{/if}

		<div class="flex gap-3">
			<button
				type="submit"
				class="rounded-card bg-accent px-6 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent/80"
			>
				Create
			</button>
			<a
				href="/admin/categories"
				class="rounded-card px-6 py-2.5 text-sm text-ink-muted transition-colors hover:text-ink"
			>
				Cancel
			</a>
		</div>
	</form>
</div>
