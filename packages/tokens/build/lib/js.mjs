// dist/js/index.js + index.d.ts: resolved tokens as plain objects.
import { DIST, GENERATED_HEADER, readJson, writeOut } from "./config.mjs";

const typeOf = (value, indent = "  ") => {
  if (Array.isArray(value)) return `readonly [${value.map((v) => typeOf(v, indent)).join(", ")}]`;
  if (value && typeof value === "object") {
    const inner = Object.entries(value)
      .map(([k, v]) => `${indent}  readonly ${JSON.stringify(k)}: ${typeOf(v, `${indent}  `)};`)
      .join("\n");
    return `{\n${inner}\n${indent}}`;
  }
  return typeof value === "number" ? "number" : "string";
};

export async function writeJs() {
  const light = await readJson(`${DIST}/json/tokens.json`);
  const dark = await readJson(`${DIST}/json/tokens.dark.json`);

  const js = `// ${GENERATED_HEADER}
export const light = ${JSON.stringify(light, null, 2)};

/** Dark mode overrides: semantic color only. Merge over \`light\` for a full set. */
export const dark = ${JSON.stringify(dark, null, 2)};

export default { light, dark };
`;
  const dts = `// ${GENERATED_HEADER}
export declare const light: ${typeOf(light, "")};

export declare const dark: ${typeOf(dark, "")};

declare const _default: { light: typeof light; dark: typeof dark };
export default _default;
`;
  await writeOut(`${DIST}/js/index.js`, js);
  await writeOut(`${DIST}/js/index.d.ts`, dts);
}
