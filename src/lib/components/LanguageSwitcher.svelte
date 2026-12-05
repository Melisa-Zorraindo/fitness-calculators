<script lang="ts">
	import { browser } from '$app/env';
	import { get } from '#lib/i18n.ts';

	const i18n = get();

	const switchTo = (next: string) => {
		if (browser) {
			localStorage.setItem('lang', next);
		}
		i18n.locale = next;
	};
</script>

<div class="relative">
	<button
		type="button"
		popovertarget="language-menu"
		aria-label={i18n.t('common.language')}
		aria-haspopup="listbox"
		class="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-white px-3 text-sm font-medium text-mist-950 [anchor-name:--language-btn] hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:outline-none"
	>
		<span class="icon-[keyline-icons--globe-sharp] size-4 text-mist-800" aria-hidden="true"></span>
		<span>{i18n.locale?.toUpperCase()}</span>
	</button>

	<div
		id="language-menu"
		popover
		role="listbox"
		class="inset-auto m-0 mt-2 w-52 rounded-xl border border-gray-200 bg-white p-1.5 text-mist-950 shadow-lg [position-anchor:--language-btn] [position-area:bottom_span-left]"
	>
		{#each i18n.locales as loc (loc)}
			<button
				type="button"
				role="option"
				aria-selected={i18n.locale === loc}
				popovertarget="language-menu"
				popovertargetaction="hide"
				onclick={() => switchTo(loc)}
				class="flex h-10 w-full cursor-pointer items-center justify-between rounded-lg px-3 text-start text-sm hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:outline-none aria-selected:bg-teal-200 aria-selected:font-semibold"
			>
				<span>{i18n.l(loc, `lang.${loc}`)}</span>
				{#if i18n.locale === loc}
					<span class="icon-[keyline-icons--check] size-3.5" aria-hidden="true"></span>
				{/if}
			</button>
		{/each}
	</div>
</div>
