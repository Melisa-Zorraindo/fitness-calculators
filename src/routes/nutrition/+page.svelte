<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import Number from '#lib/components/inputs/Number.svelte';
	import Radio from '#lib/components/inputs/Radio.svelte';
	import Select from '#lib/components/inputs/Select.svelte';
	import { calculateBmrMifflinStJeor, calculateMacros, calculateTdee } from 'fit-tools';
	import type { ActivityLevel, Gender, Goal } from 'fit-tools';
	import { get } from '#lib/i18n.js';
	import { formatNumber } from '#lib/utils/formatNumber.js';

	const i18n = get();

	type Diet = 'weightlifting' | 'balanced' | 'keto';

	let gender = $state<Gender>((localStorage.getItem('gender') as Gender) || 'female');
	let weight = $state(globalThis.Number(localStorage.getItem('weight')) || 60);
	let height = $state(globalThis.Number(localStorage.getItem('height')) || 160);
	let age = $state(globalThis.Number(localStorage.getItem('age')) || 42);
	let activityLevel = $state<ActivityLevel>(
		(localStorage.getItem('activityLevel') as ActivityLevel) || 'moderate'
	);
	let goal = $state<Goal>((localStorage.getItem('goal') as Goal) || 'maintain');
	let diet = $state<Diet>((localStorage.getItem('diet') as Diet) || 'weightlifting');
	let bmr = $derived(calculateBmrMifflinStJeor(gender, age, weight, height));
	const tdee = $derived(calculateTdee(bmr, activityLevel, goal));

	const dietSplit = $derived.by(() => {
		switch (diet) {
			case 'balanced':
				return { carbs: 50, fat: 30, protein: 20 };
			case 'keto':
				return { carbs: 10, fat: 75, protein: 15 };
			case 'weightlifting': {
				// 2g protein (4 kcal/g) and 1g fat (9 kcal/g) per kg of body weight, the rest is carbs
				const protein = ((weight * 2 * 4) / tdee) * 100;
				const fat = ((weight * 1 * 9) / tdee) * 100;
				return { carbs: Math.max(0, 100 - protein - fat), fat, protein };
			}
		}
	});

	const { carbs, fat, protein } = $derived(
		calculateMacros(tdee, dietSplit.carbs, dietSplit.fat, dietSplit.protein)
	);
	const activity = $derived(tdee - bmr);
	const bmrPct = $derived(Math.floor((bmr / tdee) * 100));
	const actPct = $derived(100 - bmrPct);

	$effect(() => {
		localStorage.setItem('gender', gender);
		localStorage.setItem('weight', String(weight));
		localStorage.setItem('height', String(height));
		localStorage.setItem('age', String(age));
		localStorage.setItem('activityLevel', activityLevel);
		localStorage.setItem('goal', goal);
		localStorage.setItem('diet', diet);
	});
</script>

<section class="mx-2 mb-2.5 rounded-sm bg-gray-100 p-3">
	<div class="grid grid-cols-3 gap-2">
		<Card
			text={i18n.t('nutrition.heading_daily_calories')}
			value={formatNumber(tdee, i18n.locale)}
			unit={i18n.t('common.kcal')}
			variant="primary"
		/>
		<Card
			text={i18n.t('nutrition.heading_carbs')}
			value={formatNumber(carbs, i18n.locale)}
			unit="g"
		/>
		<Card text={i18n.t('nutrition.heading_fat')} value={formatNumber(fat, i18n.locale)} unit="g" />
		<Card
			text={i18n.t('nutrition.heading_protein')}
			value={formatNumber(protein, i18n.locale)}
			unit="g"
		/>
	</div>
</section>

<section class="mx-2 mb-2.5 rounded-sm bg-gray-100 p-3" aria-labelledby="energy-title">
	<h2 id="energy-title" class="mb-3 text-sm tracking-wider text-mist-800 uppercase">
		{i18n.t('nutrition.heading_distribution')}
	</h2>

	<div class="rounded-sm border border-gray-300 bg-white p-3 tabular-nums">
		<!-- BMR -->
		<div class="pb-2.5">
			<div class="flex items-baseline justify-between gap-2">
				<span class="text-sm tracking-wider text-mist-800 uppercase"
					>{i18n.t('nutrition.span_bmr')}</span
				>
				<span class="text-xl font-bold tracking-tighter text-mist-950">
					{formatNumber(bmr, i18n.locale)}
					<span class="text-sm font-normal tracking-normal text-gray-600"
						>{i18n.t('common.kcal')}</span
					>
				</span>
			</div>
			<div
				class="mt-2 h-3 overflow-hidden rounded-sm border border-gray-500 bg-white"
				aria-hidden="true"
			>
				<div class="h-full border-e border-gray-500 bg-teal-200" style="width: {bmrPct}%"></div>
			</div>
			<p class="mt-1.5 text-sm text-gray-600">{bmrPct}% &middot; {i18n.t('nutrition.p_at_rest')}</p>
		</div>

		<!-- Activity -->
		<div class="border-t border-gray-200 pt-2.5">
			<div class="flex items-baseline justify-between gap-2">
				<span class="text-sm tracking-wider text-mist-800 uppercase"
					>{i18n.t('nutrition.span_activity')}</span
				>
				<span class="text-xl font-bold tracking-tighter text-mist-950">
					{formatNumber(activity, i18n.locale)}
					<span class="text-sm font-normal tracking-normal text-gray-600"
						>{i18n.t('common.kcal')}</span
					>
				</span>
			</div>
			<div
				class="mt-2 h-3 overflow-hidden rounded-sm border border-gray-500 bg-white"
				aria-hidden="true"
			>
				<div class="h-full border-e border-gray-500 bg-purple-100" style="width: {actPct}%"></div>
			</div>
			<p class="mt-1.5 text-sm text-gray-600">
				{actPct}% · {i18n.t('nutrition.p_movement_and_training')}
			</p>
		</div>
	</div>
</section>

<form class="mx-2 mb-2.5 space-y-6 rounded-sm bg-gray-100 p-3">
	<fieldset>
		<legend class="mb-3 text-sm tracking-wider text-mist-800 uppercase">
			{i18n.t('nutrition.legend_your_body')}
		</legend>
		<div class="space-y-4">
			<Radio
				text={i18n.t('common.gender')}
				name="gender"
				options={[
					{ value: 'female', label: i18n.t('common.female') },
					{ value: 'male', label: i18n.t('common.male') }
				]}
				bind:value={gender}
			/>

			<div class="grid grid-cols-3 gap-3">
				<div class="flex flex-col gap-1.5">
					<Number
						id="weight"
						text={i18n.t('common.weight')}
						name="weight"
						min={40}
						max={400}
						step={0.1}
						inputmode="decimal"
						placeholder="60"
						bind:value={weight}
					/>
				</div>
				<div class="flex flex-col gap-1.5">
					<Number
						id="height"
						text={i18n.t('common.height')}
						name="height"
						min={130}
						max={230}
						step={1}
						inputmode="numeric"
						placeholder="160"
						bind:value={height}
					/>
				</div>
				<div class="flex flex-col gap-1.5">
					<Number
						id="age"
						text={i18n.t('common.age')}
						name="age"
						min={18}
						max={99}
						step={1}
						inputmode="numeric"
						placeholder="42"
						bind:value={age}
					/>
				</div>
			</div>

			<Select
				id="activity"
				text={i18n.t('nutrition.text_activity_level')}
				name="activity"
				options={[
					{ value: 'sedentary', label: i18n.t('nutrition.label_sedentary') },
					{ value: 'light', label: i18n.t('nutrition.label_light') },
					{ value: 'moderate', label: i18n.t('nutrition.label_moderate') },
					{ value: 'heavy', label: i18n.t('nutrition.label_heavy') },
					{ value: 'veryHeavy', label: i18n.t('nutrition.label_very_heavy') }
				]}
				bind:value={activityLevel}
			/>

			<Select
				id="goal"
				text={i18n.t('nutrition.text_goal')}
				name="goal"
				options={[
					{ value: 'moderateLose', label: i18n.t('nutrition.label_cut') },
					{ value: 'mildLose', label: i18n.t('nutrition.label_mild_cut') },
					{ value: 'maintain', label: i18n.t('nutrition.label_maintain') },
					{ value: 'mildGain', label: i18n.t('nutrition.label_mild_bulk') },
					{ value: 'moderateGain', label: i18n.t('nutrition.label_bulk') }
				]}
				bind:value={goal}
			/>

			<Radio
				text={i18n.t('nutrition.text_macro_split')}
				name="macro"
				options={[
					{ value: 'weightlifting', label: i18n.t('nutrition.label_weightlifting') },
					{ value: 'balanced', label: i18n.t('nutrition.label_balanced') },
					{ value: 'keto', label: i18n.t('nutrition.label_keto') }
				]}
				bind:value={diet}
			/>
		</div>
	</fieldset>
</form>
