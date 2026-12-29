// src/lib/tune.ts
/** What a file may say. The amount and shape of one backdrop are kept to what suits it when it is drawn. */
var RANGES$1 = {
	draw: [0, 99999],
	amount: [1, 50],
	shape: [0, 300],
	colour: [1, 3],
	strength: [30, 150],
	movement: [0, 200]
};
/** One setting from a file or from what is stored: the value if it is one, or what it can be. */
function setting(key, x) {
	if (key === "mirrored") return typeof x === "boolean" ? { ok: { mirrored: x } } : { needs: "is true or false" };
	if (!Object.hasOwn(RANGES$1, key)) return null;
	const [least, most] = RANGES$1[key];
	return Number.isInteger(x) && x >= least && x <= most ? { ok: { [key]: x } } : { needs: `needs a whole number from ${least} to ${most}` };
}
// src/lib/themes.ts
/** The ready-made themes. Their colours live in themes.css; the first is Alcova's own look, and the fallback. */
var THEMES = [
	{
		id: "aurora",
		name: "Aurora",
		hint: "Night blue under green northern lights",
		cards: "over",
		backdrop: "aurora",
		morning: "sunrise"
	},
	{
		id: "alcova",
		name: "Petrol and lilac",
		hint: "Deep petrol with soft lilac",
		cards: "over",
		backdrop: "arcade"
	},
	{
		id: "midnight",
		name: "Midnight",
		hint: "True black, made for OLED screens",
		cards: "over",
		backdrop: "moons"
	},
	{
		id: "nightfall",
		name: "Nightfall",
		hint: "Dusky blue-grey, after Tokyo Night",
		cards: "over",
		backdrop: "stars",
		morning: "clouds"
	},
	{
		id: "onyx",
		name: "Onyx",
		hint: "Cool slate grey, after One Dark",
		cards: "list",
		backdrop: "marble"
	},
	{
		id: "lapis",
		name: "Lapis",
		hint: "Royal blue with touches of gold",
		cards: "over",
		backdrop: "facets"
	},
	{
		id: "lagoon",
		name: "Lagoon",
		hint: "Dark water and bright turquoise",
		cards: "glass",
		backdrop: "swell"
	},
	{
		id: "sprout",
		name: "Sprout",
		hint: "Slate with fresh green",
		cards: "below",
		backdrop: "leaves"
	},
	{
		id: "forest",
		name: "Forest",
		hint: "Deep woodland green and moss",
		cards: "below",
		backdrop: "stems"
	},
	{
		id: "copper",
		name: "Copper",
		hint: "Warm brown, copper and patina",
		cards: "below",
		backdrop: "cogs"
	},
	{
		id: "ember",
		name: "Ember",
		hint: "Near black with glowing orange",
		cards: "below",
		backdrop: "embers"
	},
	{
		id: "hearth",
		name: "Hearth",
		hint: "Earthy and warm, after Gruvbox",
		cards: "below",
		backdrop: "halftone"
	},
	{
		id: "amber",
		name: "Amber",
		hint: "Slate blue with golden light, after Ayu",
		cards: "below",
		backdrop: "dunes"
	},
	{
		id: "garnet",
		name: "Garnet",
		hint: "Dark wine and ruby red",
		cards: "over",
		backdrop: "prism"
	},
	{
		id: "blossom",
		name: "Blossom",
		hint: "Dusky plum and cherry pink",
		cards: "glass",
		backdrop: "bokeh"
	},
	{
		id: "sorbet",
		name: "Sorbet",
		hint: "Peach, mint and lilac pastels",
		cards: "glass",
		backdrop: "gradient"
	},
	{
		id: "neon",
		name: "Night drive",
		hint: "City lights in pink and cyan",
		cards: "glass",
		backdrop: "city"
	},
	{
		id: "outrun",
		name: "Outrun",
		hint: "A purple sunset from the 80s",
		cards: "glass",
		backdrop: "retro"
	},
	{
		id: "ultraviolet",
		name: "Ultraviolet",
		hint: "Rich purple and bright yellow",
		cards: "glass",
		backdrop: "planets"
	},
	{
		id: "monolith",
		name: "Monolith",
		hint: "Olive grey and hot pink, after Monokai",
		cards: "list",
		backdrop: "slabs"
	},
	{
		id: "inkwash",
		name: "Ink wash",
		hint: "Black, white and a hint of paper",
		cards: "list",
		backdrop: "soft",
		morning: "ridgelines"
	},
	{
		id: "contrast",
		name: "High contrast",
		hint: "The strongest colours, easiest to read",
		cards: "below"
	}
];
/** How scene cards are laid out: a choice of its own, apart from colours. "theme" follows the theme's suggestion. */
var CARDS = [
	{
		id: "theme",
		name: "Theme's choice"
	},
	{
		id: "below",
		name: "Text below"
	},
	{
		id: "over",
		name: "On the picture"
	},
	{
		id: "glass",
		name: "Glass label"
	},
	{
		id: "big",
		name: "Big first"
	},
	{
		id: "list",
		name: "List"
	}
];
/** What is drawn behind the page, also a choice of its own. "theme" is what the theme has: one it names, or its own glow, grid or grain. */
var BACKDROPS = [
	{
		id: "theme",
		name: "Theme's choice"
	},
	{
		id: "plain",
		name: "Plain"
	},
	{
		id: "aurora",
		name: "Aurora"
	},
	{
		id: "sunrise",
		name: "Sunrise"
	},
	{
		id: "stems",
		name: "Old forest"
	},
	{
		id: "leaves",
		name: "Leaves"
	},
	{
		id: "clouds",
		name: "Clouds"
	},
	{
		id: "dunes",
		name: "Dunes"
	},
	{
		id: "embers",
		name: "Embers"
	},
	{
		id: "arcade",
		name: "Arcade"
	},
	{
		id: "city",
		name: "City"
	},
	{
		id: "retro",
		name: "Retro sunset"
	},
	{
		id: "planets",
		name: "Planets"
	},
	{
		id: "moons",
		name: "Moon phases"
	},
	{
		id: "slabs",
		name: "Monoliths"
	},
	{
		id: "marble",
		name: "Marble"
	},
	{
		id: "cogs",
		name: "Clockwork"
	},
	{
		id: "threads",
		name: "Threads"
	},
	{
		id: "window",
		name: "Window"
	},
	{
		id: "arches",
		name: "Arches"
	},
	{
		id: "ridgelines",
		name: "Ridgelines"
	},
	{
		id: "swell",
		name: "Swell"
	},
	{
		id: "prism",
		name: "Prism"
	},
	{
		id: "spiral",
		name: "Spiral"
	},
	{
		id: "contours",
		name: "Contours"
	},
	{
		id: "soft",
		name: "Soft light"
	},
	{
		id: "gradient",
		name: "Gradient"
	},
	{
		id: "facets",
		name: "Facets"
	},
	{
		id: "layers",
		name: "Layers"
	},
	{
		id: "rings",
		name: "Rings"
	},
	{
		id: "beams",
		name: "Beams"
	},
	{
		id: "silk",
		name: "Silk"
	},
	{
		id: "bokeh",
		name: "Bokeh"
	},
	{
		id: "halftone",
		name: "Halftone"
	},
	{
		id: "stars",
		name: "Constellation"
	},
	{
		id: "grain",
		name: "Film grain"
	}
];
/** The colours a file may set, with the words the editor uses for them. */
var COLOURS = {
	bg: "Background",
	bg2: "Panels and cards",
	up: "Buttons and fields",
	ink: "Text",
	dim: "Quiet text",
	line: "Lines",
	accent: "Main colour",
	on: "Text on the main colour",
	accent2: "Second colour: moments",
	accent3: "Third colour: ratings",
	glass: "Top bar",
	glow: "Glow behind the page",
	grid: "Grid behind the page",
	grain: "Film grain behind the page",
	edge: "Panel outline",
	good: "Good",
	warn: "Warnings",
	bad: "Errors",
	info: "Notes"
};
var HEADINGS = {
	normal: "100%",
	condensed: "74%",
	narrow: "62%"
};
var FONTS = {
	archivo: "Archivo,system-ui,sans-serif",
	serif: "ui-serif,'Iowan Old Style',Charter,Georgia,serif",
	mono: "ui-monospace,'SF Mono',Menlo,Consolas,monospace"
};
var HEX = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
var RANGES = {
	corners: [6, 20],
	blur: [0, 40]
};
/** The small part of TOML a theme needs: sections, and keys with text, whole numbers or yes/no. */
function read(text) {
	const values = { "": {} }, problems = [];
	let section = "";
	text.split(/\r?\n/).forEach((raw, i) => {
		const line = raw.replace(/^\s+|\s+$/g, ""), at = `Line ${i + 1}`;
		if (!line || line.startsWith("#")) return;
		const head = /^\[([a-z]+)\]\s*(#.*)?$/.exec(line);
		if (head) {
			section = head[1];
			if (values[section]) problems.push(`${at}: [${section}] comes twice`);
			else values[section] = {};
			return;
		}
		const kv = /^([a-z][a-z0-9-]*)\s*=\s*("[^"\\]*"|-?\d+|true|false)\s*(#.*)?$/.exec(line);
		if (!kv) {
			problems.push(`${at}: not understood`);
			return;
		}
		const [, k, v] = kv;
		if (k in values[section]) problems.push(`${at}: ${k} comes twice`);
		values[section][k] = v.startsWith("\"") ? v.slice(1, -1) : v === "true" ? true : v === "false" ? false : Number(v);
	});
	return {
		values,
		problems
	};
}
function parse(text) {
	if (text.length > 2e4) return {
		ok: false,
		problems: ["The file is too long for a theme"]
	};
	const { values: v, problems } = read(text), top = v[""], skipped = [];
	const known = (where, x, all) => {
		if (typeof x !== "string") {
			problems.push(`${where} can be ${all.join(", ")}`);
			return;
		}
		if (all.includes(x)) return x;
		skipped.push(`${where} "${x}"`);
	};
	if (top["alcova-theme"] !== 1) problems.push(top["alcova-theme"] === void 0 ? "The file needs alcova-theme = 1 at the top" : `Theme files of version ${top["alcova-theme"]} are unknown here`);
	const name = top.name;
	if (typeof name !== "string" || !name.trim() || name.length > 40) problems.push("name needs to be some text, at most 40 characters");
	const by = top.by;
	if (by !== void 0 && (typeof by !== "string" || by.length > 40)) problems.push("by needs to be some text, at most 40 characters");
	const base = known("based-on", top["based-on"] ?? "alcova", THEMES.map((t) => t.id)) ?? "alcova";
	for (const k of Object.keys(top)) if (![
		"alcova-theme",
		"name",
		"by",
		"based-on"
	].includes(k)) skipped.push(k);
	for (const s of Object.keys(v)) if (![
		"",
		"dark",
		"light",
		"shape",
		"backdrop"
	].includes(s)) skipped.push(`[${s}]`);
	const palette = (mode) => {
		const out = {};
		for (const [k, c] of Object.entries(v[mode] ?? {})) if (!(k in COLOURS)) skipped.push(`[${mode}] ${k}`);
		else if (typeof c !== "string" || !HEX.test(c)) problems.push(`[${mode}] ${k} needs a colour like "#1e333a"`);
		else out[k] = c.toLowerCase();
		return out;
	};
	const dark = palette("dark"), light = palette("light"), shape = {};
	for (const [k, x] of Object.entries(v.shape ?? {})) if (k === "corners" || k === "blur") {
		const [lo, hi] = RANGES[k];
		if (typeof x !== "number" || x < lo || x > hi) problems.push(`[shape] ${k} needs a whole number from ${lo} to ${hi}`);
		else shape[k] = x;
	} else if (k === "headings") shape.headings = known("[shape] headings", x, Object.keys(HEADINGS));
	else if (k === "font") shape.font = known("[shape] font", x, Object.keys(FONTS));
	else if (k === "backdrop") shape.backdrop = known("[shape] backdrop", x, BACKDROPS.map((b) => b.id).filter((b) => b !== "theme"));
	else if (k === "cards") shape.cards = known("[shape] cards", x, CARDS.map((c) => c.id).filter((c) => c !== "theme"));
	else if (k === "capitals") {
		if (typeof x === "boolean") shape.capitals = x;
		else problems.push("[shape] capitals is true or false");
	} else skipped.push(`[shape] ${k}`);
	let tune = {};
	for (const [k, x] of Object.entries(v.backdrop ?? {})) {
		const s = setting(k, x);
		if (!s) skipped.push(`[backdrop] ${k}`);
		else if ("ok" in s) tune = {
			...tune,
			...s.ok
		};
		else problems.push(`[backdrop] ${k} ${s.needs}`);
	}
	return problems.length ? {
		ok: false,
		problems
	} : {
		ok: true,
		theme: {
			name: name.trim(),
			...by ? { by } : {},
			base,
			dark,
			light,
			shape,
			...Object.keys(tune).length ? { tune } : {}
		},
		skipped
	};
}
/** Back to a file, for downloading and for the editor, which keeps the file as what it saves. */
function write(t) {
	const lines = [
		`alcova-theme = 1`,
		`name = "${t.name.replace(/["\\]/g, "")}"`,
		...t.by ? [`by = "${t.by.replace(/["\\]/g, "")}"`] : [],
		`based-on = "${t.base}"`
	];
	for (const mode of ["dark", "light"]) {
		const keys = Object.keys(COLOURS).filter((k) => t[mode][k]);
		if (keys.length) lines.push("", `[${mode}]`, ...keys.map((k) => `${k} = "${t[mode][k]}"`));
	}
	const s = Object.entries(t.shape).filter(([, x]) => x !== void 0);
	if (s.length) lines.push("", "[shape]", ...s.map(([k, x]) => `${k} = ${typeof x === "string" ? `"${x}"` : x}`));
	const tune = Object.entries(t.tune ?? {}).filter(([, x]) => x !== void 0);
	if (tune.length) lines.push("", "[backdrop]", ...tune.map(([k, x]) => `${k} = ${x}`));
	return lines.join("\n") + "\n";
}
/** Red, green, blue and alpha, 0 to 1. */
function rgba(hex) {
	let h = hex.slice(1);
	if (h.length <= 4) h = [...h].map((c) => c + c).join("");
	const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
	return [
		n(0),
		n(2),
		n(4),
		h.length === 8 ? n(6) : 1
	];
}
function over(top, under) {
	const [r, g, b, a] = rgba(top), [r2, g2, b2] = rgba(under);
	return [
		r * a + r2 * (1 - a),
		g * a + g2 * (1 - a),
		b * a + b2 * (1 - a)
	];
}
var lum = ([r, g, b]) => {
	const f = (c) => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
	return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);
};
/** How readable one colour is on another, as in WCAG: 1 to 21. A see-through colour is first laid over the page. */
function contrast(fg, bgc, page) {
	const b = over(bgc, page);
	const [hi, lo] = [lum(over(fg, "#" + b.map((c) => Math.round(c * 255).toString(16).padStart(2, "0")).join(""))), lum(b)].sort((x, y) => y - x);
	return (hi + .05) / (lo + .05);
}
/** The pairs that should stay readable, as WCAG asks: text 4.5 to 1, marks and outlines 3 to 1. A theme that misses is still yours to keep; the editor says which pair. */
var PAIRS = [
	[
		"ink",
		"bg",
		4.5
	],
	[
		"ink",
		"bg2",
		4.5
	],
	[
		"ink",
		"up",
		4.5
	],
	[
		"dim",
		"bg",
		4.5
	],
	[
		"dim",
		"bg2",
		4.5
	],
	[
		"on",
		"accent",
		4.5
	],
	[
		"bad",
		"bg",
		4.5
	],
	[
		"accent",
		"bg",
		3
	],
	[
		"accent2",
		"bg",
		3
	],
	[
		"accent3",
		"bg",
		3
	],
	[
		"good",
		"bg",
		3
	],
	[
		"warn",
		"bg",
		3
	],
	[
		"info",
		"bg",
		3
	]
];
function unreadable(p, mode) {
	return PAIRS.flatMap(([f, b, need]) => {
		const got = contrast(p[f], p[b], p.bg);
		const what = f === "on" ? COLOURS.on.toLowerCase() : `${COLOURS[f].toLowerCase()} on ${COLOURS[b].toLowerCase()}`;
		return got < need ? [`${mode === "dark" ? "Dark" : "Light"}: ${what} is ${got.toFixed(1)} to 1, and needs ${need}`] : [];
	});
}
/** The rules for [data-theme=custom], from the base's own values with the file's on top. Every value is one this file
*  checked, or one read from the app's own stylesheet. */
function rules(t, base, baseShape, as = "custom") {
	const full = (m) => ({
		...base[m],
		...t[m]
	});
	const dark = full("dark"), light = full("light"), warnings = [...unreadable(dark, "dark"), ...unreadable(light, "light")];
	const shape = { ...baseShape };
	if (t.shape.corners !== void 0) {
		shape["--r"] = `${t.shape.corners}px`;
		shape["--rs"] = String(+(t.shape.corners / 12).toFixed(3));
	}
	if (t.shape.blur !== void 0) shape["--blur"] = `${t.shape.blur}px`;
	if (t.shape.headings) shape["--tight"] = HEADINGS[t.shape.headings];
	if (t.shape.font) shape["--font"] = FONTS[t.shape.font];
	if (t.shape.capitals !== void 0) {
		shape["--case"] = t.shape.capitals ? "uppercase" : "none";
		shape["--track"] = t.shape.capitals ? ".04em" : "0em";
	}
	const decl = (o) => Object.entries(o).map(([k, x]) => `${k}:${x}`).join(";");
	const colours = (p) => decl(Object.fromEntries(Object.entries(p).map(([k, x]) => [`--${k}`, x])));
	const sel = `[data-theme=${as}][data-theme=${as}]`;
	return {
		css: `${sel}{${decl(shape)};${colours(dark)}}${sel}[data-mode=light]{${colours(light)}}`,
		warnings
	};
}
// ../../../../alcova-themes/tools/checker.ts
var palette = (id, mode) => {
	const out = {};
	const take = (sel) => {
		for (const m of ":root,[data-theme]{--r:12px;--rs:1;--tight:74%;--font:Archivo,system-ui,sans-serif;--blur:22px;--glow:transparent;--grid:transparent;--grain:transparent;--edge:transparent;--hglow:none;--hgrad:none;--hfill:currentColor;--case:none;--track:0em}\n:root,[data-theme=alcova]{--bg:#0d181b;--bg2:#14242a;--up:#1e333a;--ink:#eaf4f4;--dim:#94adb1;--line:#ffffff14;--accent:#cdb8ff;--accent2:#7ee0cf;--accent3:#f5c76b;--on:#1d1233;--glass:#172a31d9;--glow:#cdb8ff1c;--good:#7fd6a0;--warn:#f5b971;--bad:#ff7b80;--info:#7cc4ff}\n[data-mode=light],[data-theme=alcova][data-mode=light]{--bg:#e9f0f0;--bg2:#fff;--up:#dde8e9;--ink:#10262b;--dim:#51696e;--line:#10262b1c;--accent:#6240b5;--accent2:#0e7466;--accent3:#8a5a00;--on:#fff;--glass:#ffffffe0;--glow:#6240b514;--good:#2d7549;--warn:#a35a00;--bad:#c0262d;--info:#1d63b8}\n[data-mode=light]{color-scheme:light}\n[data-mode=light]{--play:#cdb8ff}\n[data-mode=light]{--play:color-mix(in srgb,var(--accent) 60%,#fff)}\n[data-theme=aurora]{--bg:#0b1222;--bg2:#131d33;--up:#1e2c4a;--ink:#e2ebfc;--dim:#97a9cb;--line:#c0d4f516;--accent:#82b1ff;--accent2:#5fe6b0;--accent3:#c79bff;--on:#081123;--glass:#131d33d9;--glow:#82b1ff24;--good:#8fdc8a;--warn:#f0bd6e;--bad:#ff7d92;--info:#7dcfff;--r:10px;--rs:0.833;--tight:80%}\n[data-theme=aurora][data-mode=light]{--bg:#e7edf6;--bg2:#fff;--up:#d3deee;--ink:#13203c;--dim:#48597a;--line:#13203c1c;--accent:#1f55b5;--accent2:#0b7453;--accent3:#7238b8;--on:#fff;--glass:#ffffffe6;--glow:#1f55b514;--good:#1f7a4a;--warn:#8a5a12;--bad:#a8324a;--info:#006c86}\n[data-theme=midnight]{--bg:#000;--bg2:#0b0b0d;--up:#1a1a1e;--ink:#f2f2f2;--dim:#9a9aa2;--line:#ffffff12;--accent:#cdb8ff;--on:#1d1233;--glass:#000000b8;--good:#7fd6a0;--warn:#f5b971;--bad:#ff7b80;--info:#7cc4ff;--accent2:#7ee0cf;--accent3:#f5c76b}\n[data-theme=midnight][data-mode=light]{--bg:#f4f4f5;--bg2:#fff;--up:#e4e4e7;--ink:#111113;--dim:#5b5b63;--line:#1111131c;--accent:#6240b5;--on:#fff;--glass:#ffffffd9;--good:#2f7d32;--warn:#a35a00;--bad:#c0262d;--info:#1d63b8;--accent2:#0e7466;--accent3:#8a5a00}\n[data-theme=ember]{--bg:#0f0c0a;--bg2:#18130f;--up:#271e17;--ink:#f6ede6;--dim:#b39f90;--line:#ffe6d214;--accent:#ff8a3d;--on:#2a1203;--glass:#18130fcc;--glow:#ff6a002e;--good:#9bd17a;--warn:#ffc857;--bad:#ff6b5e;--info:#7ab8ff;--r:10px;--rs:0.833;--tight:68%;--accent2:#7fc8ff;--accent3:#ffd166}\n[data-theme=ember][data-mode=light]{--bg:#f7f0e9;--bg2:#fffaf5;--up:#eddfd2;--ink:#2a1a10;--dim:#6f5646;--line:#2a1a101f;--accent:#c2410c;--on:#fff;--glass:#fffaf5e0;--glow:#ff8a3d24;--good:#3c791f;--warn:#8a5a00;--bad:#b42318;--info:#1f5fae;--accent2:#1f5fae;--accent3:#8a5a00}\n[data-theme=forest]{--bg:#0d1611;--bg2:#132019;--up:#1d2f24;--ink:#e6efe7;--dim:#93a99a;--line:#e6efe714;--accent:#b4d98f;--on:#142410;--glass:#132019c7;--glow:#8fcf7a1c;--good:#9fdc7e;--warn:#e8c36a;--bad:#f08a7a;--info:#8cc4d8;--r:18px;--rs:1.5;--tight:80%;--accent2:#e8c36a;--accent3:#f29a8a}\n[data-theme=forest][data-mode=light]{--bg:#edf2ea;--bg2:#fbfdf9;--up:#dfe8da;--ink:#16261b;--dim:#4c6353;--line:#16261b1c;--accent:#2f6b3a;--on:#fff;--glass:#fbfdf9d0;--glow:#2f6b3a14;--good:#2f6b3a;--warn:#8a5a00;--bad:#b42318;--info:#1f5f8a;--accent2:#8a5a00;--accent3:#b0413e}\n[data-theme=neon]{--bg:#100722;--bg2:#190b33;--up:#2a1249;--ink:#fbefff;--dim:#b9a1d4;--line:#ff3ea524;--accent:#ff3ea5;--on:#1a0010;--glass:#190b33d9;--glow:#ff3ea53d;--good:#39ffb6;--warn:#ffd23f;--bad:#ff5c7a;--info:#2de2e6;--edge:#ff3ea54d;--hglow:0 0 18px #ff3ea5b3;--grid:#2de2e626;--r:6px;--rs:0.5;--tight:62%;--case:uppercase;--track:.04em;--accent2:#2de2e6;--accent3:#ffd23f}\n[data-theme=neon][data-mode=light]{--bg:#fff3fa;--bg2:#fff;--up:#fbdcee;--ink:#2a0a3d;--dim:#6e4a82;--line:#2a0a3d1c;--accent:#c4007a;--on:#fff;--glass:#ffffffe6;--glow:#ff3ea526;--good:#007a5a;--warn:#8a5a00;--bad:#c4002f;--info:#00757a;--edge:#c4007a40;--hglow:none;--grid:#c4007a17;--accent2:#00757a;--accent3:#8a5a00}\n[data-theme=contrast]{--bg:#000;--bg2:#000;--up:#1c1c1c;--ink:#fff;--dim:#e2e2e2;--line:#ffffff66;--accent:#ffe600;--on:#000;--glass:#000;--good:#5dff7a;--warn:#ffb000;--bad:#ff7070;--info:#6bc8ff;--edge:#ffffffb3;--r:10px;--rs:0.833;--tight:100%;--blur:0px;--accent2:#6bc8ff;--accent3:#ffe600}\n[data-theme=contrast][data-mode=light]{--bg:#fff;--bg2:#fff;--up:#ececec;--ink:#000;--dim:#262626;--line:#00000066;--accent:#0038b8;--on:#fff;--glass:#fff;--good:#006b16;--warn:#7a4b00;--bad:#b00000;--info:#0038b8;--edge:#000000b3;--accent2:#0038b8;--accent3:#7a4b00}\n[data-theme=onyx]{--bg:#282c34;--bg2:#21252b;--up:#323842;--ink:#dcdfe4;--dim:#9da5b4;--line:#dcdfe414;--accent:#61afef;--on:#1b2330;--glass:#21252be0;--good:#98c379;--warn:#e5c07b;--bad:#ec8189;--info:#56b6c2;--accent2:#c678dd;--accent3:#e5c07b;--r:8px;--rs:0.667;--tight:88%}\n[data-theme=onyx][data-mode=light]{--bg:#fafafa;--bg2:#fff;--up:#eaeaeb;--ink:#383a42;--dim:#5d606b;--line:#383a421c;--accent:#2f62d6;--on:#fff;--glass:#ffffffe0;--good:#3f7f3e;--warn:#986801;--bad:#c03b2f;--info:#0f7a8a;--accent2:#a626a4;--accent3:#986801}\n[data-theme=amber]{--bg:#1f2430;--bg2:#1c212b;--up:#2a303e;--ink:#cccac2;--dim:#9ea4ae;--line:#cccac214;--accent:#ffcc66;--on:#2a1f00;--glass:#1c212be0;--glow:#ffcc6614;--good:#d5ff80;--warn:#ffad66;--bad:#f28779;--info:#73d0ff;--accent2:#73d0ff;--accent3:#dfbfff;--r:10px;--rs:0.833;--tight:80%}\n[data-theme=amber][data-mode=light]{--bg:#fcfcfc;--bg2:#fff;--up:#ececec;--ink:#343a42;--dim:#5b626b;--line:#4a4f551c;--accent:#a35f00;--on:#fff;--glass:#ffffffe0;--glow:#ffaa3318;--good:#5a7a00;--warn:#a85200;--bad:#c93636;--info:#2877b3;--accent2:#2877b3;--accent3:#7a4cb8}\n[data-theme=monolith]{--grain:#f8f8f230;--bg:#272822;--bg2:#1e1f1c;--up:#3e3d32;--ink:#f8f8f2;--dim:#b0aa90;--line:#f8f8f214;--accent:#f92672;--on:#111210;--glass:#1e1f1ce0;--good:#a6e22e;--warn:#fd971f;--bad:#ff6a5c;--info:#66d9ef;--accent2:#a6e22e;--accent3:#e6db74;--r:6px;--rs:0.5;--tight:90%}\n[data-theme=monolith][data-mode=light]{--grain:#27282229;--bg:#fafaf8;--bg2:#fff;--up:#ebebe4;--ink:#272822;--dim:#5f5c4c;--line:#2728221c;--accent:#c7004f;--on:#fff;--glass:#ffffffe0;--good:#4d7a00;--warn:#a85d00;--bad:#c0392b;--info:#0a7a96;--accent2:#4d7a00;--accent3:#7c6c00}\n[data-theme=outrun]{--bg:#262335;--bg2:#241b2f;--up:#34294f;--ink:#f4eeff;--dim:#bdb4d6;--line:#ff7edb1f;--accent:#ff7edb;--on:#2a0a26;--glass:#241b2fe0;--glow:#ff7edb2e;--good:#72f1b8;--warn:#fede5d;--bad:#ff5a64;--info:#36f9f6;--accent2:#36f9f6;--accent3:#fede5d;--edge:#ff7edb33;--grid:#ff7edb1f;--hgrad:linear-gradient(90deg,#fede5d,#ff7edb 55%,#b16cff);--hfill:transparent;--r:8px;--rs:0.667;--tight:66%}\n[data-theme=outrun][data-mode=light]{--bg:#fbf4ff;--bg2:#fff;--up:#efe2fb;--ink:#261a3a;--dim:#5f4f78;--line:#261a3a1c;--accent:#b5179e;--on:#fff;--glass:#ffffffe6;--glow:#ff7edb24;--good:#0b7a57;--warn:#8a6100;--bad:#c0182c;--info:#007a81;--accent2:#007a81;--accent3:#8a6100;--edge:#b5179e33;--grid:#b5179e14;--hgrad:linear-gradient(90deg,#c2410c,#b5179e 55%,#6a2bd1)}\n[data-theme=ultraviolet]{--bg:#2d2b55;--bg2:#1e1e3f;--up:#3d3b73;--ink:#ffffff;--dim:#b4aaf0;--line:#ffffff17;--accent:#fad000;--on:#1e1e3f;--glass:#1e1e3fd9;--glow:#b362ff33;--good:#3ad900;--warn:#ff9d00;--bad:#ff5c8a;--info:#9effff;--accent2:#9effff;--accent3:#ff9d00;--r:10px;--rs:0.833;--tight:80%}\n[data-theme=ultraviolet][data-mode=light]{--bg:#f4f2ff;--bg2:#fff;--up:#e6e2ff;--ink:#1e1e3f;--dim:#4d4a80;--line:#1e1e3f1c;--accent:#5b2ee6;--on:#fff;--glass:#ffffffe0;--glow:#5b2ee614;--good:#2a7a00;--warn:#9a5a00;--bad:#c4174f;--info:#007a8a;--accent2:#007a8a;--accent3:#9a5a00}\n[data-theme=hearth]{--grain:#ebdbb238;--bg:#282828;--bg2:#32302f;--up:#3c3836;--ink:#ebdbb2;--dim:#a89984;--line:#ebdbb214;--accent:#fe8019;--on:#241200;--glass:#32302ff5;--good:#b8bb26;--warn:#fabd2f;--bad:#ff6f5e;--info:#83a598;--edge:#504945;--r:6px;--rs:0.5;--tight:100%;--blur:0px;--accent2:#8ec07c;--accent3:#fabd2f}\n[data-theme=hearth][data-mode=light]{--grain:#3c38362e;--bg:#fdf8e4;--bg2:#fffdf3;--up:#f1e6c6;--ink:#3c3836;--dim:#665c54;--line:#3c38361f;--accent:#af3a03;--on:#fbf1c7;--glass:#fffdf3f5;--good:#6b670c;--warn:#8f5a08;--bad:#9d0006;--info:#076678;--edge:#d5c4a1;--accent2:#39704e;--accent3:#8f5a08}\n[data-theme=nightfall]{--glow:#7aa2f724;--bg:#16161e;--bg2:#1f2030;--up:#2a2c40;--ink:#d5dbf5;--dim:#9aa3c9;--line:#c0caf516;--accent:#7aa2f7;--accent2:#bb9af7;--accent3:#ff9e64;--on:#10131f;--glass:#1f2030d9;--good:#9ece6a;--warn:#e0af68;--bad:#f7768e;--info:#7dcfff;--r:10px;--rs:0.833;--tight:80%}\n[data-theme=nightfall][data-mode=light]{--glow:#2959aa14;--bg:#e9ecf6;--bg2:#fafaff;--up:#d9deee;--ink:#262c45;--dim:#545a78;--line:#343b581f;--accent:#2959aa;--accent2:#7b43ba;--accent3:#965027;--on:#ffffff;--glass:#f7f7fbe6;--good:#33635c;--warn:#8a5a12;--bad:#a8324a;--info:#006c86}\n[data-theme=sprout]{--glow:#42d39224;--bg:#17212c;--bg2:#1f2c3a;--up:#2c3d4f;--ink:#ecf4f1;--dim:#a0b3bf;--line:#dff5ec16;--accent:#42d392;--accent2:#6fc3ff;--accent3:#ffcc95;--on:#06251a;--glass:#1f2c3ad9;--good:#7be0a8;--warn:#ffcb6b;--bad:#ff7f8f;--info:#7cc4ff;--r:14px;--rs:1.167;--tight:86%}\n[data-theme=sprout][data-mode=light]{--glow:#42b88322;--bg:#f3f8f5;--bg2:#ffffff;--up:#dfeae5;--ink:#213547;--dim:#4f6474;--line:#2135471c;--accent:#14774c;--accent2:#1f6aa8;--accent3:#94500f;--on:#ffffff;--glass:#ffffffe6;--good:#1f7a45;--warn:#8f5700;--bad:#c02742;--info:#1f63b0}\n[data-theme=garnet]{--glow:#ff3b6130;--bg:#190d12;--bg2:#26141b;--up:#381d27;--ink:#fbeaec;--dim:#c3a0a8;--line:#ffd9e016;--accent:#ff5470;--accent2:#7fa6ff;--accent3:#ffb454;--on:#2a0009;--glass:#26141bd9;--good:#7fd6a0;--warn:#ffcf70;--bad:#ff9a7a;--info:#8fc7ff;--r:12px;--rs:1;--tight:74%}\n[data-theme=garnet][data-mode=light]{--glow:#c4123b14;--bg:#fbf1f2;--bg2:#ffffff;--up:#f3dfe2;--ink:#33121b;--dim:#79525c;--line:#33121b1c;--accent:#b3123a;--accent2:#2b55c4;--accent3:#8f5200;--on:#ffffff;--glass:#ffffffe6;--good:#2f7d32;--warn:#965700;--bad:#b3360f;--info:#1d63b8}\n[data-theme=blossom]{--glow:#ff9ec72e;--bg:#241722;--bg2:#301f2e;--up:#432b40;--ink:#ffeef6;--dim:#cfa9c0;--line:#ffd6e81a;--accent:#ff9ec7;--accent2:#8fdcd8;--accent3:#ffc98a;--on:#3a0a22;--glass:#301f2ecc;--good:#9be0b0;--warn:#ffd28a;--bad:#ff8f8f;--info:#a9c8ff;--r:18px;--rs:1.5;--tight:90%}\n[data-theme=blossom][data-mode=light]{--glow:#ff7eb63d;--bg:#ffeaf2;--bg2:#fffafc;--up:#ffd9e6;--ink:#3a2030;--dim:#7c5268;--line:#3a20301c;--accent:#b8296e;--accent2:#0b7478;--accent3:#9a4b10;--on:#ffffff;--glass:#fffafcf0;--good:#2c7a4d;--warn:#965200;--bad:#b3261e;--info:#3a5fb0}\n[data-theme=lagoon]{--glow:#5eead42b;--bg:#0a1f33;--bg2:#102b45;--up:#193b5b;--ink:#eaf7ff;--dim:#9dbbd1;--line:#d6f3ff17;--accent:#5fe3e0;--accent2:#ff9c8f;--accent3:#ffe08a;--on:#00282b;--glass:#102b45cc;--good:#7be3a5;--warn:#ffcf7a;--bad:#ff8596;--info:#8ec5ff;--r:16px;--rs:1.333;--tight:80%}\n[data-theme=lagoon][data-mode=light]{--glow:#0891b21c;--bg:#eaf7f9;--bg2:#ffffff;--up:#d3ebef;--ink:#0c2a40;--dim:#456478;--line:#0c2a401c;--accent:#08707f;--accent2:#b8402f;--accent3:#8a5c00;--on:#ffffff;--glass:#ffffffe6;--good:#1f7a45;--warn:#8f5700;--bad:#c02742;--info:#1d63b8}\n[data-theme=lapis]{--glow:#3d5bff38;--bg:#0c1030;--bg2:#151a45;--up:#212860;--ink:#f2eedf;--dim:#aeb1d6;--line:#f0d99a1f;--accent:#f0c75e;--accent2:#8fa4ff;--accent3:#f39bb0;--on:#241a00;--glass:#151a45e0;--good:#86d7a0;--warn:#ffb35c;--bad:#ff8a90;--info:#8cc8ff;--r:8px;--rs:0.667;--tight:74%}\n[data-theme=lapis][data-mode=light]{--glow:#2740b814;--bg:#f3f4fb;--bg2:#ffffff;--up:#e0e4f5;--ink:#171d4a;--dim:#54587c;--line:#171d4a1f;--accent:#2740b8;--accent2:#845800;--accent3:#a3335a;--on:#ffffff;--glass:#fffdf7e6;--good:#2f7d32;--warn:#8f5700;--bad:#b8242f;--info:#1d63b8}\n[data-theme=copper]{--glow:#e08a5a1f;--bg:#1b1613;--bg2:#28201b;--up:#3a2e27;--ink:#f6e9df;--dim:#bfa595;--line:#f6e0d017;--accent:#e8956a;--accent2:#6fcdb8;--accent3:#f2cf7e;--on:#2b1002;--glass:#28201be0;--good:#8fd19e;--warn:#f5c065;--bad:#ff8278;--info:#86c5e0;--r:10px;--rs:0.833;--tight:84%;--grain:#f0d9c830}\n[data-theme=copper][data-mode=light]{--grain:#3a24182b;--bg:#f7efe8;--bg2:#fffaf6;--up:#ebddd2;--ink:#33231a;--dim:#6f5648;--line:#33231a1f;--accent:#9c4a1f;--accent2:#17695c;--accent3:#85590a;--on:#ffffff;--glass:#fffaf6e6;--good:#3a7436;--warn:#8c5600;--bad:#b3261e;--info:#22658a}\n[data-theme=inkwash]{--grain:#ffffff28;--bg:#131313;--bg2:#1c1c1c;--up:#2a2a2a;--ink:#f1f0ec;--dim:#a5a4a0;--line:#ffffff17;--accent:#f1f0ec;--accent2:#a9b4c2;--accent3:#d8c7a1;--on:#131313;--glass:#1c1c1ce6;--good:#a7c7a5;--warn:#dcc27e;--bad:#ea9088;--info:#a5bfd6;--r:6px;--rs:0.5;--tight:100%}\n[data-theme=inkwash][data-mode=light]{--grain:#00000026;--bg:#f8f7f2;--bg2:#fffefb;--up:#e9e7de;--ink:#1b1b1a;--dim:#5e5c55;--line:#1b1b1a1f;--accent:#1b1b1a;--accent2:#4f5d6e;--accent3:#75602c;--on:#fbfaf6;--glass:#fbfaf6e6;--good:#40693d;--warn:#7d5a10;--bad:#a33229;--info:#34607f}\n[data-theme=sorbet]{--glow:#ffb8a02b;--bg:#1f1b2a;--bg2:#2a2539;--up:#3a334e;--ink:#fff3ec;--dim:#c0b3cc;--line:#ffe9e01a;--accent:#ffb199;--accent2:#9fe6c8;--accent3:#d5b8ff;--on:#3a1206;--glass:#2a2539cc;--good:#a0e3b4;--warn:#ffd48f;--bad:#ff8f9d;--info:#a5cdff;--r:20px;--rs:1.667;--tight:92%}\n[data-theme=sorbet][data-mode=light]{--glow:#ffb08a40;--bg:#fff4ec;--bg2:#fffcfa;--up:#fbe2d5;--ink:#3b2a3f;--dim:#77607a;--line:#3b2a3f1a;--accent:#b0452a;--accent2:#1c7058;--accent3:#7c4bb0;--on:#ffffff;--glass:#fffcfaf0;--good:#2c7a4d;--warn:#945400;--bad:#b8244a;--info:#3a5fb0}".matchAll(sel)) for (const [, k, x] of m[1].matchAll(/--([a-z0-9]+):([^;}]+)/g)) if (k in COLOURS) out[k] = x;
	};
	take(/:root,\[data-theme=alcova\]\{([^}]*)\}/g);
	if (mode === "light") take(/\[data-mode=light\],\[data-theme=alcova\]\[data-mode=light\]\{([^}]*)\}/g);
	if (id !== "alcova") {
		take(new RegExp(`(?:^|\\})\\[data-theme=${id}\\]\\{([^}]*)\\}`, "gm"));
		if (mode === "light") take(new RegExp(`\\[data-theme=${id}\\]\\[data-mode=light\\]\\{([^}]*)\\}`, "g"));
	}
	for (const k of Object.keys(COLOURS)) if (!/^#[0-9a-f]{3,8}$/i.test(out[k] ?? "")) out[k] = "#0000";
	return out;
};
/** The file as Alcova itself writes it: without comments or anything else that isn't the theme. */
var tidy = (theme) => write({
	...theme,
	by: void 0
});
var builtIn = THEMES.map((t) => t.name);
/** The theme, what is wrong with its file, and what is hard to read; with all its colours, for its picture. */
function check(text) {
	const r = parse(text);
	if (!r.ok) return {
		ok: false,
		problems: r.problems
	};
	if (r.skipped.length) return {
		ok: false,
		problems: r.skipped.map((s) => `${s} is not something a theme has`)
	};
	const base = {
		dark: palette(r.theme.base, "dark"),
		light: palette(r.theme.base, "light")
	};
	return {
		ok: true,
		theme: r.theme,
		hard: rules(r.theme, base, {}).warnings,
		colours: {
			dark: {
				...base.dark,
				...r.theme.dark
			},
			light: {
				...base.light,
				...r.theme.light
			}
		}
	};
}
export { builtIn, check, tidy };
