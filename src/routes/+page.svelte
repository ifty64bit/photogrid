<script lang="ts">
	let { data } = $props();
</script>

<main class="min-h-screen bg-canvas text-ink">
	<section class="flex min-h-screen flex-col items-center justify-center px-gutter">
		<span class="font-mono text-xs tracking-widest text-accent uppercase">Photography Portfolio</span>

		<h1 class="mt-6 max-w-3xl text-center font-serif text-5xl leading-tight font-semibold tracking-tight md:text-7xl">
			Light captured,<br />stories preserved
		</h1>

		<p class="mt-8 max-w-lg text-center text-ink-muted leading-relaxed">
			A curated collection of moments, landscapes, and portraits — each frame a chapter of light and
			shadow.
		</p>

		<nav class="mt-12 flex gap-8">
			<a
				href="/gallery"
				class="rounded-full bg-accent px-8 py-3 font-sans text-sm font-medium text-canvas transition-opacity hover:opacity-90"
			>
				View Gallery
			</a>
			<a
				href="/about"
				class="rounded-full px-8 py-3 font-sans text-sm font-medium text-ink-muted ring-1 ring-border transition-all hover:text-ink hover:ring-ink-muted"
			>
				About
			</a>
		</nav>

		<div class="mt-24 h-px w-32 bg-border"></div>
	</section>
</main>
