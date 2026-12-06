<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import Number from '#lib/components/inputs/Number.svelte';
	import Range from '#lib/components/inputs/Range.svelte';
	import RepsLadder from '#lib/components/RepsLadder.svelte';
	import { calculateOneRepMaxTuchscherer, calculateWeightToLift } from 'fit-tools';
	import { get } from '#lib/i18n.js';
	import { formatNumber } from '#lib/utils/formatNumber.js';

	const i18n = get();

	let rpe = $state(globalThis.Number(localStorage.getItem('rpe')) || 8);
	let targetRpe = $state(globalThis.Number(localStorage.getItem('targetRpe')) || 9.5);
	let weight = $state(globalThis.Number(localStorage.getItem('liftedWeight')) || 50);
	let reps = $state(globalThis.Number(localStorage.getItem('reps')) || 3);
	let targetReps = $state(globalThis.Number(localStorage.getItem('targetReps')) || 6);
	const oneRepMax = $derived(calculateOneRepMaxTuchscherer(reps, rpe, weight));
	const weightToLift = $derived(calculateWeightToLift(targetReps, targetRpe, oneRepMax));
	const pctOfOneRepMax = $derived(oneRepMax > 0 ? (weightToLift / oneRepMax) * 100 : 0);

	const ladderRows = $derived(
		Array.from({ length: 12 }, (_, i) => {
			const r = i + 1;
			const load = calculateWeightToLift(r, targetRpe, oneRepMax);
			return {
				reps: r,
				pct: oneRepMax > 0 ? Math.round((load / oneRepMax) * 100) : 0,
				rpe: targetRpe,
				rir: 10 - targetRpe,
				load
			};
		})
	);

	$effect(() => {
		localStorage.setItem('rpe', String(rpe));
		localStorage.setItem('targetRpe', String(targetRpe));
		localStorage.setItem('liftedWeight', String(weight));
		localStorage.setItem('reps', String(reps));
		localStorage.setItem('targetReps', String(targetReps));
	});
</script>

<div class="mx-2 mb-2.5 grid grid-cols-2 gap-2 rounded-sm bg-gray-100 p-3">
	<Card
		text={i18n.t('lift.heading_load')}
		value={formatNumber(weightToLift, i18n.locale)}
		unit="kg"
		variant="primary"
	/>
	<Card text="1RM" value={formatNumber(oneRepMax, i18n.locale)} unit="kg" />
	<Card text="% 1RM" value={formatNumber(Math.round(pctOfOneRepMax), i18n.locale)} unit="%" />
</div>

<form class="mx-2 mb-2.5 space-y-6 rounded-sm bg-gray-100 p-3">
	<fieldset>
		<legend class="mb-3 text-sm tracking-wider text-mist-800 uppercase"
			>{i18n.t('lift.legend_last_set')}</legend
		>

		<div class="space-y-4">
			<div class="grid grid-cols-2 gap-3">
				<div class="flex flex-col gap-1.5">
					<Number
						id="weight"
						text={i18n.t('common.weight')}
						name="weight"
						min={1}
						max={500}
						step={0.5}
						inputmode="decimal"
						placeholder="50"
						bind:value={weight}
					/>
				</div>
				<div class="flex flex-col gap-1.5">
					<Number
						id="reps"
						text={i18n.t('common.reps')}
						name="reps"
						min={1}
						max={12}
						step={1}
						inputmode="numeric"
						placeholder="3"
						bind:value={reps}
					/>
				</div>
			</div>

			<Range
				id="rpe"
				text={i18n.t('common.rpe').toLocaleUpperCase()}
				name="rpe"
				min={6.5}
				max={10}
				step={0.5}
				bind:value={rpe}
				minLabel={i18n.t('lift.min_label', { value: formatNumber(6.5, i18n.locale) })}
				maxLabel={i18n.t('lift.max_label', { value: formatNumber(10, i18n.locale) })}
			/>
		</div>
	</fieldset>

	<fieldset>
		<legend class="mb-3 text-sm tracking-wider text-mist-800 uppercase">
			{i18n.t('lift.legend_next_set')}
		</legend>

		<div class="space-y-4">
			<div class="flex flex-col gap-1.5">
				<Number
					id="target-reps"
					text={i18n.t('lift.text_target_reps')}
					name="target-reps"
					min={1}
					max={12}
					step={1}
					inputmode="numeric"
					placeholder="6"
					bind:value={targetReps}
				/>
			</div>

			<Range
				id="target-rpe"
				text={i18n.t('lift.text_target_rpe')}
				name="target-rpe"
				min={6.5}
				max={10}
				step={0.5}
				bind:value={targetRpe}
			/>
		</div>
	</fieldset>
</form>

<RepsLadder rows={ladderRows} {targetReps} />
