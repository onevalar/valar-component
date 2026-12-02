<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Social Links", "社交链接")}</Card.Title>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="spotify-url"
					>{previewCopy("Spotify Artist URL", "Spotify 艺术家主页链接")}</Field.Label
				>
				<InputGroup.Root>
					<InputGroup.Addon>
						<IconPlaceholder
							lucide="CirclePlusIcon"
							tabler="IconCirclePlus"
							hugeicons="PlusSignCircleIcon"
							phosphor="PlusCircleIcon"
							remixicon="RiAddCircleLine"
						/>
					</InputGroup.Addon>
					<InputGroup.Input id="spotify-url" value="spotify.com/artist/3j...2k" />
				</InputGroup.Root>
			</Field.Field>
			<Field.Field>
				<Field.Label for="instagram-handle"
					>{previewCopy("Instagram Handle", "Instagram 用户名")}</Field.Label
				>
				<InputGroup.Root>
					<InputGroup.Addon>
						<IconPlaceholder
							lucide="CameraIcon"
							tabler="IconCamera"
							hugeicons="Camera01Icon"
							phosphor="CameraIcon"
							remixicon="RiCameraLine"
						/>
					</InputGroup.Addon>
					<InputGroup.Input id="instagram-handle" value="@julianduryea_music" />
				</InputGroup.Root>
			</Field.Field>
			<Field.Field>
				<Field.Label for="soundcloud-url"
					>{previewCopy("SoundCloud URL", "SoundCloud 链接")}</Field.Label
				>
				<InputGroup.Root>
					<InputGroup.Addon>
						<IconPlaceholder
							lucide="CloudIcon"
							tabler="IconCloud"
							hugeicons="CloudUploadIcon"
							phosphor="CloudIcon"
							remixicon="RiCloudLine"
						/>
					</InputGroup.Addon>
					<InputGroup.Input id="soundcloud-url" placeholder="soundcloud.com/username" />
				</InputGroup.Root>
			</Field.Field>
			<Field.Field>
				<Field.Label for="website-url">{previewCopy("Website", "网站")}</Field.Label>
				<InputGroup.Root>
					<InputGroup.Addon>
						<IconPlaceholder
							lucide="GlobeIcon"
							tabler="IconWorld"
							hugeicons="Globe02Icon"
							phosphor="GlobeIcon"
							remixicon="RiGlobalLine"
						/>
					</InputGroup.Addon>
					<InputGroup.Input id="website-url" placeholder="https://yoursite.com" />
				</InputGroup.Root>
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer class="justify-end gap-2">
		<Button variant="secondary">{previewCopy("Discard", "放弃更改")}</Button>
		<Button>{previewCopy("Save Changes", "保存更改")}</Button>
	</Card.Footer>
</Card.Root>
