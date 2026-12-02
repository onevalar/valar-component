<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let brightness = $state(75);
	let temperature = $state([0.3, 0.7]);
	let priceRange = $state([25, 75]);
	let colorBalance = $state([10, 20, 70]);
</script>

<Example title="Slider Fields">
	<Field.Group>
		<Field.Field>
			<Field.Label for="slider-volume">{previewCopy("Volume", "音量")}</Field.Label>
			<Slider type="single" id="slider-volume" value={50} max={100} step={1} />
		</Field.Field>
		<Field.Field>
			<Field.Label for="slider-brightness"
				>{previewCopy("Screen Brightness", "屏幕亮度")}</Field.Label
			>
			<Slider type="single" id="slider-brightness" bind:value={brightness} max={100} step={5} />
			<Field.Description
				>{previewCopy("Current brightness:", "当前亮度：")} {brightness}%</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="slider-quality">{previewCopy("Video Quality", "视频画质")}</Field.Label>
			<Field.Description
				>{previewCopy(
					"Higher quality uses more bandwidth.",
					"画质越高，占用的带宽越多。"
				)}</Field.Description
			>
			<Slider type="single" id="slider-quality" value={720} max={1080} min={360} step={360} />
		</Field.Field>
		<Field.Field>
			<Field.Label for="slider-temperature"
				>{previewCopy("Temperature Range", "温度范围")}</Field.Label
			>
			<Slider
				type="multiple"
				id="slider-temperature"
				bind:value={temperature}
				min={0}
				max={1}
				step={0.1}
			/>
			<Field.Description>
				{previewCopy("Range:", "范围：")}
				{temperature[0].toFixed(1)} - {temperature[1].toFixed(1)}
			</Field.Description>
		</Field.Field>
		<Field.Field>
			<Field.Label for="slider-price-range">{previewCopy("Price Range", "价格范围")}</Field.Label>
			<Slider type="multiple" id="slider-price-range" bind:value={priceRange} max={100} step={5} />
			<Field.Description>${priceRange[0]} - ${priceRange[1]}</Field.Description>
		</Field.Field>
		<Field.Field>
			<Field.Label for="slider-color-balance"
				>{previewCopy("Color Balance", "色彩平衡")}</Field.Label
			>
			<Slider
				type="multiple"
				id="slider-color-balance"
				bind:value={colorBalance}
				max={100}
				step={10}
			/>
			<Field.Description>
				{previewCopy("Red:", "红色：")}
				{colorBalance[0]}{previewCopy("%, Green:", "%，绿色：")}
				{colorBalance[1]}{previewCopy("%, Blue:", "%，蓝色：")}
				{colorBalance[2]}%
			</Field.Description>
		</Field.Field>
		<Field.Field data-invalid>
			<Field.Label for="slider-invalid">{previewCopy("Invalid Slider", "无效的滑块")}</Field.Label>
			<Slider type="single" id="slider-invalid" value={40} max={100} aria-invalid />
			<Field.Description
				>{previewCopy("This slider has validation errors.", "滑块未通过验证。")}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled>
			<Field.Label for="slider-disabled-field"
				>{previewCopy("Disabled Slider", "已禁用的滑块")}</Field.Label
			>
			<Slider type="single" id="slider-disabled-field" value={50} max={100} disabled />
			<Field.Description
				>{previewCopy("This slider is currently disabled.", "滑块目前已禁用。")}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
