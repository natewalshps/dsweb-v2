// dist/js/motion.js: presets in the units Motion (motion/react) expects.
import { DIST, GENERATED_HEADER, readJson, writeOut } from "./config.mjs";

const toSeconds = (value) => {
  const ms = String(value).endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000;
  return Math.round(ms) / 1000;
};
const mapValues = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v)]));

export async function writeMotion() {
  const { motion } = await readJson(`${DIST}/json/tokens.json`);

  const duration = mapValues(motion.duration, toSeconds);
  const durationMs = mapValues(motion.duration, (v) => Math.round(toSeconds(v) * 1000));
  const ease = motion.ease;
  const spring = mapValues(motion.spring, (v) => ({ type: "spring", ...v }));

  const js = `// ${GENERATED_HEADER}
/** Seconds, for Motion's \`transition.duration\`. */
export const duration = ${JSON.stringify(duration, null, 2)};

/** Milliseconds, for MUI \`theme.transitions.duration\` and CSS. */
export const durationMs = ${JSON.stringify(durationMs, null, 2)};

/** Cubic-bezier control points, for Motion's \`transition.ease\`. */
export const ease = ${JSON.stringify(ease, null, 2)};

/** Spring presets: spread into a Motion \`transition\`. */
export const spring = ${JSON.stringify(spring, null, 2)};

/** Transition to use when the user prefers reduced motion: opacity only, fast. */
export const reduced = { duration: duration.fast, ease: ease.standard };
`;
  const keys = (obj) => Object.keys(obj).map((k) => JSON.stringify(k)).join(" | ");
  const dts = `// ${GENERATED_HEADER}
export declare const duration: Readonly<Record<${keys(duration)}, number>>;
export declare const durationMs: Readonly<Record<${keys(durationMs)}, number>>;
export declare const ease: Readonly<Record<${keys(ease)}, readonly [number, number, number, number]>>;
export declare const spring: Readonly<Record<${keys(spring)}, { readonly type: "spring"; readonly stiffness: number; readonly damping: number }>>;
export declare const reduced: { readonly duration: number; readonly ease: readonly [number, number, number, number] };
`;
  await writeOut(`${DIST}/js/motion.js`, js);
  await writeOut(`${DIST}/js/motion.d.ts`, dts);
}
