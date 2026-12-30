// Keep this list aligned with the joined controls in style-valar.css.
// Count only controls, even when the SDK renders a popup or a form proxy in place.
const GROUP_CONTROL =
	":is(button,a,input,select,textarea,[role=combobox],[data-slot=input-group],[data-slot=button-group-text],[data-slot=native-select-wrapper]):not([hidden],[type=hidden],[aria-hidden=true])";

export const FIRST_CONTROL = `:nth-child(1 of ${GROUP_CONTROL})`;
export const LAST_CONTROL = `:nth-last-child(1 of ${GROUP_CONTROL})`;

// Qualifying the root makes an explicit radius take precedence over the default shape.
function endpoint(selector: string) {
	return `[&[data-slot=button-group]>${selector.replaceAll(" ", "_")}]`;
}

export const GROUP_START = endpoint(FIRST_CONTROL);
export const GROUP_END = endpoint(LAST_CONTROL);
