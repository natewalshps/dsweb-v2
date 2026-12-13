// Checks declared foreground/background pairs against WCAG 2.x minimums in
// light and dark mode. Exits 1 if any required pair fails, so CI blocks the
// release. Writes dist/reports/contrast.md. Run after build.
import { DIST, get, readJson, writeOut } from "./lib/config.mjs";

const TEXT = 4.5; // WCAG 1.4.3, normal text
const LARGE = 3; //  WCAG 1.4.3, large text (24px+, or 18.66px+ bold)
const UI = 3; //     WCAG 1.4.11, borders, focus rings, icons

/** [foreground, background, minimum, what it covers] as semantic color paths. */
const pairs = [
  ["text.default", "bg.default", TEXT, "Body text"],
  ["text.default", "bg.subtle", TEXT, "Text on warm white"],
  ["text.default", "bg.muted", TEXT, "Text on gray fill"],
  ["text.default", "bg.info", TEXT, "Text on info background"],
  ["text.heading", "bg.default", TEXT, "Headings"],
  ["text.muted", "bg.default", TEXT, "Secondary text"],
  ["text.muted", "bg.subtle", TEXT, "Secondary text on warm white"],
  ["text.link", "bg.default", TEXT, "Links"],
  ["action.primary.fg", "action.primary.bg", TEXT, "Primary button"],
  ["action.primary.fg", "action.primary.bg-hover", TEXT, "Primary button, hover"],
  ["action.primary.fg", "action.primary.bg-pressed", TEXT, "Primary button, pressed"],
  ["action.secondary.fg", "action.secondary.bg", TEXT, "Secondary button"],
  ["text.default", "action.selected.bg", TEXT, "Selected item"],
  ["text.on-accent", "accent.brand", LARGE, "Text on Optum Orange (large text only)"],
  ["border.input", "bg.default", UI, "Input border"],
  ["focus.ring", "bg.default", UI, "Focus ring"],
  ["focus.ring", "bg.subtle", UI, "Focus ring on warm white"],
  ["icon.default", "bg.default", UI, "Icons"],
  ["feedback.error.fg", "bg.default", TEXT, "Error text"],
  ["feedback.error.fg", "feedback.error.bg", TEXT, "Error text on error tint"],
  ["feedback.error.on-solid", "feedback.error.solid", TEXT, "Error badge"],
  ["feedback.warning.fg", "bg.default", UI, "Warning outline and icon"],
  ["feedback.warning.on-solid", "feedback.warning.solid", TEXT, "Warning badge"],
  ["feedback.success.fg", "bg.default", UI, "Success outline and icon"],
  ["feedback.success.on-solid", "feedback.success.solid", TEXT, "Success badge"],
  ["feedback.info.on-solid", "feedback.info.solid", TEXT, "Info badge"],
];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const light = await readJson(`${DIST}/json/tokens.json`);
const darkOverrides = await readJson(`${DIST}/json/tokens.dark.json`);
const modes = { light, dark: { ...light, color: { ...light.color, ...darkOverrides.color } } };

let failures = 0;
const sections = Object.entries(modes).map(([mode, tokens]) => {
  const rows = pairs.map(([fg, bg, min, label]) => {
    const f = get(tokens, `color.${fg}`).slice(0, 7);
    const b = get(tokens, `color.${bg}`).slice(0, 7);
    const r = ratio(f, b);
    // Compare at two decimals, the precision WCAG tools report.
    const ok = Math.round(r * 100) / 100 >= min;
    if (!ok) failures++;
    const result = ok ? (r - min < 0.1 ? "pass, no margin" : "pass") : "**FAIL**";
    return `| ${label} | \`${fg}\` on \`${bg}\` | ${f} / ${b} | ${min}:1 | ${r.toFixed(2)}:1 | ${result} |`;
  });
  return `## ${mode[0].toUpperCase()}${mode.slice(1)} mode\n\n| Use | Pair | Values | Needs | Ratio | Result |\n|---|---|---|--:|--:|---|\n${rows.join("\n")}`;
});

await writeOut(
  `${DIST}/reports/contrast.md`,
  `# Contrast report\n\nWCAG 2.x relative luminance. Text needs 4.5:1, large text and UI parts 3:1.\n\n${sections.join("\n\n")}\n`,
);

if (failures) {
  console.error(`✖ ${failures} contrast pair(s) below minimum. See dist/reports/contrast.md`);
  process.exit(1);
}
console.log(`✔ All ${pairs.length * 2} contrast pairs pass`);
