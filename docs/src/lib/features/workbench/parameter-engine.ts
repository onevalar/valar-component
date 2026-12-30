/** No DOM or framework dependency. Editors own their schemas and the mapping to real outputs. */
export type ParameterValue = string | number | boolean;
export type ParametersMap = Record<string, ParameterValue>;
export type ParameterScope =
	| { kind: "global"; base: string }
	| { kind: "component"; component: string };
export type ParameterDefinition = {
	key: string;
	group: string;
} & (
	| { kind: "number"; min: number; max: number; step?: number; unit?: string }
	| { kind: "select"; options: readonly { value: string; label: string }[] }
	| { kind: "boolean" | "text" | "color" }
);
export type ParameterSpec<V extends ParametersMap> = {
	scope: ParameterScope;
	fields: readonly ParameterDefinition[];
	baseline: V;
	parse: (candidate: V) => V;
};
export type ParameterState<V extends ParametersMap> = {
	readonly spec: ParameterSpec<V>;
	readonly values: V;
	readonly locked: readonly string[];
	readonly past: readonly V[];
	readonly future: readonly V[];
	readonly gesture?: V;
};
const limit = 80;

export function changes<V extends ParametersMap>(baseline: V, values: V): Partial<V> {
	return Object.fromEntries(
		Object.entries(values).filter(([key, value]) => baseline[key] !== value)
	) as Partial<V>;
}

function validated<V extends ParametersMap>(spec: ParameterSpec<V>, values: V): V {
	const result = spec.parse({ ...values });
	for (const key of Object.keys(result)) {
		const value = result[key];
		if (
			!Object.hasOwn(spec.baseline, key) ||
			typeof value !== typeof spec.baseline[key] ||
			(typeof value === "number" && !Number.isFinite(value))
		)
			throw new Error("Invalid parameter: " + key);
	}
	if (Object.keys(spec.baseline).length !== Object.keys(result).length)
		throw new Error("Incomplete parameter set");
	return Object.freeze({ ...result });
}

export function createParameters<V extends ParametersMap>(
	spec: ParameterSpec<V>,
	values: V = spec.baseline,
	locked: readonly string[] = []
): ParameterState<V> {
	const keys = new Set(spec.fields.map((field) => field.key));
	if (
		keys.size !== spec.fields.length ||
		spec.fields.some((field) => !Object.hasOwn(spec.baseline, field.key))
	)
		throw new Error("Invalid parameter definition");
	return {
		spec: { ...spec, baseline: Object.freeze({ ...spec.baseline }) },
		values: validated(spec, values),
		locked: [...new Set(locked.filter((key) => keys.has(key)))],
		past: [],
		future: [],
	};
}

export function toggleLock<V extends ParametersMap>(state: ParameterState<V>, key: string) {
	if (!state.spec.fields.some((field) => field.key === key)) throw new Error("Unknown parameter");
	return {
		...state,
		locked: state.locked.includes(key)
			? state.locked.filter((k) => k !== key)
			: [...state.locked, key],
	};
}

export function startGesture<V extends ParametersMap>(state: ParameterState<V>): ParameterState<V> {
	return { ...state, gesture: state.values };
}
export function finishGesture<V extends ParametersMap>(
	state: ParameterState<V>
): ParameterState<V> {
	if (!state.gesture) return state;
	if (state.gesture === state.values || !Object.keys(changes(state.gesture, state.values)).length)
		return { ...state, values: state.gesture, gesture: undefined };
	return {
		...state,
		past: [...state.past, state.gesture].slice(-limit),
		future: [],
		gesture: undefined,
	};
}

/** Changes from one event (e.g. two linked colors) commit or fail as a unit. */
export function editParameters<V extends ParametersMap>(
	state: ParameterState<V>,
	patch: Partial<V>
): ParameterState<V> {
	const next = { ...state.values };
	let dirty = false;
	for (const key in patch) {
		if (!Object.hasOwn(patch, key)) continue;
		if (!Object.hasOwn(state.spec.baseline, key) || patch[key] === undefined)
			throw new Error("Unknown parameter: " + key);
		if (state.locked.includes(key) || patch[key] === next[key]) continue;
		next[key] = patch[key]!;
		dirty = true;
	}
	if (!dirty) return state;
	const values = validated(state.spec, next);
	if (state.gesture) return { ...state, values };
	return { ...state, values, past: [...state.past, state.values].slice(-limit), future: [] };
}

export function resetParameters<V extends ParametersMap>(state: ParameterState<V>, group?: string) {
	const keys = state.spec.fields.filter((field) => group === undefined || field.group === group);
	return editParameters(
		state,
		Object.fromEntries(keys.map(({ key }) => [key, state.spec.baseline[key]])) as Partial<V>
	);
}

/** Undo restores a complete user action, including previously edited values now locked. */
export function travel<V extends ParametersMap>(
	raw: ParameterState<V>,
	direction: "undo" | "redo"
): ParameterState<V> {
	const state = finishGesture(raw);
	const undo = direction === "undo";
	const stack = undo ? state.past : state.future;
	const values = stack.at(-1);
	if (!values) return state;
	return {
		...state,
		values,
		past: undo ? stack.slice(0, -1) : [...state.past, state.values],
		future: undo ? [...state.future, state.values] : stack.slice(0, -1),
	};
}
