<script lang="ts">
	import { get } from '#lib/i18n.js';
	import { formatNumber } from '#lib/utils/formatNumber.js';
	type Row = { reps: number; pct: number; rpe: number; rir: number; load: number };

	let { rows, targetReps }: { rows: Row[]; targetReps?: number } = $props();
	const i18n = get();
</script>

<div class="mx-2 mb-2.5 rounded-sm bg-gray-100 p-3">
	<div class="rounded-sm border border-gray-300 bg-white px-3 py-2.5">
		<div
			role="region"
			aria-label={i18n.t('lift.aria_label_reps_ladder')}
			tabindex="-1"
			class="overflow-x-auto focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:outline-none"
		>
			<table class="w-full border-collapse text-sm tabular-nums">
				<caption class="pb-2 text-start text-sm text-mist-800">
					{i18n.t('lift.caption')}
				</caption>

				<thead>
					<tr>
						<th
							scope="col"
							class="border-b border-gray-500 px-2 py-1.5 text-start text-xs font-normal tracking-wider text-mist-800 uppercase"
							>{i18n.t('common.reps')}</th
						>
						<th
							scope="col"
							class="border-b border-gray-500 px-2 py-1.5 text-end text-xs font-normal tracking-wider text-mist-800 uppercase"
							>% 1RM</th
						>
						<th
							scope="col"
							class="border-b border-gray-500 px-2 py-1.5 text-end text-xs font-normal tracking-wider text-mist-800 uppercase"
							>{i18n.t('common.rpe')}</th
						>
						<th
							scope="col"
							class="border-b border-gray-500 px-2 py-1.5 text-end text-xs font-normal tracking-wider text-mist-800 uppercase"
							>{i18n.t('lift.th_rir')}</th
						>
						<th
							scope="col"
							class="border-b border-gray-500 px-2 py-1.5 text-end text-xs font-normal tracking-wider text-mist-800 uppercase"
							>{i18n.t('lift.th_load')}</th
						>
					</tr>
				</thead>

				<tbody>
					{#each rows as row (row.reps)}
						{@const on = row.reps === targetReps}
						{@const cell = on ? 'border-y border-gray-700' : 'border-b border-gray-200'}
						<tr
							aria-current={on ? 'true' : undefined}
							class={on ? 'bg-teal-200 font-semibold' : 'even:bg-gray-50'}
						>
							<td class="px-2 py-2 text-start text-mist-950 {cell}">{row.reps}</td>
							<td class="px-2 py-2 text-end text-gray-800 {cell}"
								>{formatNumber(row.pct, i18n.locale)}</td
							>
							<td class="px-2 py-2 text-end text-gray-800 {cell}"
								>{formatNumber(row.rpe, i18n.locale)}</td
							>
							<td class="px-2 py-2 text-end text-gray-800 {cell}"
								>{formatNumber(row.rir, i18n.locale)}</td
							>
							<td class="px-2 py-2 text-end font-bold text-mist-950 {cell}"
								>{formatNumber(row.load, i18n.locale)}</td
							>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
