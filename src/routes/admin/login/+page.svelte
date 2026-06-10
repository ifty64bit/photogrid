<script lang="ts">
	let { form } = $props();
</script>

<svelte:head><title>Sign in — Photogrid Admin</title></svelte:head>

<div class="flex min-h-screen items-center justify-center bg-canvas px-gutter">
	<form method="POST" class="w-full max-w-sm space-y-6">
		<div class="text-center">
			<span class="font-serif text-2xl font-semibold text-ink">Photogrid</span>
			<p class="mt-2 text-sm text-ink-muted">Sign in to manage your portfolio</p>
		</div>

		{#if form?.error}
			<p class="rounded-card border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
				{form.error}
			</p>
		{/if}

		<label class="block space-y-2">
			<span class="text-sm text-ink-muted">Password</span>
			<input
				type="password"
				name="password"
				required
				autofocus
				class="w-full rounded-card border border-border bg-surface px-4 py-3 text-ink placeholder:text-ink-muted/50 focus:border-accent focus:outline-none"
				placeholder="Enter password"
			/>
		</label>

		<button
			type="submit"
			class="w-full rounded-card bg-accent px-4 py-3 font-medium text-canvas transition-opacity hover:opacity-90"
		>
			Sign in
		</button>
	</form>
</div>
