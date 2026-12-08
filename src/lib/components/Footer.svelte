<script lang="ts">
	import { get } from '#lib/i18n.js';
	const i18n = get();
</script>

<footer class="mx-2 mt-5 mb-2.5 rounded-sm bg-gray-100 p-3 text-center text-sm text-mist-800">
	<div class="flex flex-col gap-1.5">
		<div>
			{i18n.t('common.footer_start')}
			<span aria-hidden="true">&hearts;</span><span class="sr-only"
				>{i18n.t('common.footer_centre')}</span
			>
			{i18n.t('common.footer_end')}
		</div>
		<a href="mailto:melisazorraindo@gmail.com" class="font-bold">melisazorraindo@gmail.com</a>
	</div>
</footer>
