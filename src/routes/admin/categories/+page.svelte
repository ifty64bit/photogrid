<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<svelte:head><title>Categories — Photogrid Admin</title></svelte:head>

<div>
	<div class="flex items-center justify-between">
		<div>
			<h1 class="font-serif text-3xl font-semibold text-ink">Categories</h1>
			<p class="mt-1 text-ink-muted">Organize your work into categories</p>
		</div>
		<a
			href={resolve('/admin/categories/new')}
			class="rounded-card bg-accent px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent/80"
		>
			New Category
		</a>
	</div>

	<div class="mt-8 overflow-hidden rounded-card border border-border">
		<table class="w-full text-left text-sm">
			<thead>
				<tr class="border-b border-border bg-surface">
					<th class="px-5 py-3 font-mono text-xs text-ink-muted uppercase tracking-wider">Name</th>
					<th class="px-5 py-3 font-mono text-xs text-ink-muted uppercase tracking-wider">Slug</th>
					<th class="px-5 py-3 font-mono text-xs text-ink-muted uppercase tracking-wider">Photos</th
					>
					<th class="px-5 py-3 font-mono text-xs text-ink-muted uppercase tracking-wider"
						>Actions</th
					>
				</tr>
			</thead>
			<tbody>
				{#if data.categories.length === 0}
					<tr>
						<td colspan="4" class="px-5 py-8 text-center text-ink-muted">
							No categories yet.
							<a href={resolve('/admin/categories/new')} class="text-accent underline">Create one</a
							>
						</td>
					</tr>
				{:else}
					{#each data.categories as category (category.id)}
						<tr class="border-b border-border last:border-none">
							<td class="px-5 py-3 font-medium text-ink">{category.name}</td>
							<td class="px-5 py-3 font-mono text-xs text-ink-muted">{category.slug}</td>
							<td class="px-5 py-3 text-ink-muted">{category.count}</td>
							<td class="px-5 py-3">
								<div class="flex items-center gap-2">
									<a
										href={resolve(`/admin/categories/${category.id}/edit`)}
										class="rounded px-2 py-1 text-xs text-ink-muted transition-colors hover:bg-surface hover:text-ink"
									>
										Edit
									</a>
									<form method="post" action="?/delete" class="contents">
										<input type="hidden" name="id" value={category.id} />
										<button
											type="submit"
											class="rounded px-2 py-1 text-xs text-ink-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
											onclick={(e) => {
												if (!confirm('Delete category "' + category.name + '"?'))
													e.preventDefault();
											}}
										>
											Delete
										</button>
									</form>
								</div>
							</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
