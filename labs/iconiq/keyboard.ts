// Some IMEs expose only the legacy process key while confirming a candidate.
export function isComposing(event: KeyboardEvent) {
	return event.isComposing || event.keyCode === 229;
}
