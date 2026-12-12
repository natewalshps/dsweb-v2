// dist/mui/foundations.json: the foundation sections of optum-v2.json
// (palette, typography, font, icon, border, focus, shadow, spacing,
// breakpoints, extraColors), filled from 2026 semantic tokens.
//
// The keys match what packages/ui's palette(), typography(), shape() and
// components() builders read today, so the existing theme code works as is.
// Some legacy key names no longer describe their values (border.color["blue-3"]
// is now Warm Gray). They are kept for compatibility; components should move
// to semantic names over time.
import { DIST, get, hexToRgba, readJson, writeOut } from "./config.mjs";

const px = (n) => `${n}`;

export const buildFoundations = (t) => {
  const c = (path) => get(t, `color.${path}`);
  const textStyle = (name, bp) => {
    const s = get(t, `type.${name}.${bp}`);
    return {
      fontColor: get(t, `type.${name}.color`),
      fontFamily: s.fontFamily,
      fontSize: s.fontSize,
      fontWeight: px(s.fontWeight),
      lineHeight: s.lineHeight,
      margin: { bottom: get(t, `type.${name}.space-after-${bp}`) },
    };
  };
  const styles = Object.keys(t.type);
  const typographyFor = (bp) => Object.fromEntries(styles.map((name) => [name, textStyle(name, bp)]));
  const solid = (role) => ({
    main: c(`feedback.${role}.solid`),
    light: c(`feedback.${role}.bg`),
    dark: c(`feedback.${role}.fg`),
    contrastText: c(`feedback.${role}.on-solid`),
  });
  const e1 = get(t, "elevation.1");

  return {
    palette: {
      background: {
        accent: c("accent.brand"),
        accent2: c("bg.info"),
        default: c("bg.default"),
        gray: c("bg.muted"),
        paper: c("surface.raised"),
        secondary: c("bg.subtle"),
      },
      datavis: { primary: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [n, c(`dataviz.${n}`)])) },
      error: solid("error"),
      info: { ...solid("info"), dark: c("bg.muted") },
      neutral: { ...t.color.neutral },
      primary: {
        main: c("action.primary.bg"),
        light: c("action.primary.subtle"),
        dark: c("action.primary.bg-hover"),
        contrastText: c("action.primary.fg"),
      },
      secondary: {
        main: c("bg.subtle"),
        light: c("bg.subtle"),
        dark: c("bg.info"),
        darkblue: c("action.primary.bg"),
        linkblue: c("text.link"),
        skyblue: c("bg.info"),
        contrastText: c("text.default"),
      },
      success: solid("success"),
      text: {
        disabled: c("text.disabled"),
        hint: c("text.default"),
        onAccent: c("text.on-accent"),
        primary: c("text.default"),
        secondary: c("text.default"),
      },
      tint: {
        alert: c("feedback.warning.bg"),
        error: c("feedback.error.bg"),
        info: c("feedback.info.bg"),
        info2: c("bg.subtle"),
        success: c("feedback.success.bg"),
      },
      transparent: "transparent",
      warning: solid("warning"),
    },
    icon: { color: { primary: c("icon.default"), secondary: c("icon.accent") } },
    font: {
      family: get(t, "font.family.sans"),
      weight: Object.fromEntries(Object.entries(t.font.weight).map(([k, w]) => [k, px(w)])),
      lineHeight: { ...t.font["line-height"] },
    },
    typography: {
      desktop: { ...typographyFor("desktop"), margin: { bottom: get(t, "spacing.md") } },
      mobile: typographyFor("mobile"),
    },
    border: {
      desktop: { radius: { ...t.shape.desktop } },
      mobile: { radius: { ...t.shape.mobile } },
      color: {
        "blue-2": c("text.link"),
        "blue-3": c("action.primary.bg"),
        "gray-3": c("border.default"),
      },
      width: { ...t.stroke },
    },
    breakpoints: {
      desktop: get(t, "breakpoint.desktop"),
      desktopHd: get(t, "breakpoint.desktop-hd"),
      mobile: get(t, "breakpoint.mobile"),
      narrowTablet: get(t, "breakpoint.narrow-tablet"),
      tablet: get(t, "breakpoint.tablet"),
    },
    focus: {
      outline: {
        color: c("focus.ring"),
        highContrast: { color: c("focus.ring-inverse") },
        offset: { ...t.focus.offset },
        width: get(t, "focus.width"),
      },
      shadow: { color: { blue: c("action.primary.bg") } },
    },
    shadow: {
      color: hexToRgba(e1.color),
      offset: { x: e1.offsetX === "0px" ? "0" : e1.offsetX, y: e1.offsetY },
      radius: { blur: { 3: e1.blur }, spread: { 0: e1.spread === "0px" ? "0" : e1.spread } },
    },
    spacing: Object.fromEntries(Object.entries(t.spacing).map(([k, s]) => [k, s === "0px" ? "0" : s])),
    extraColors: {
      black: c("black"),
      dark: c("action.primary.bg-hover"),
      darkBlue: c("action.primary.bg-hover"),
      darkerBlue: c("action.primary.bg-pressed"),
      darkestBlue: c("action.primary.bg-pressed"),
      light: c("neutral.5"),
    },
  };
};

export async function writeMuiFoundations() {
  const tokens = await readJson(`${DIST}/json/tokens.json`);
  await writeOut(`${DIST}/mui/foundations.json`, `${JSON.stringify(buildFoundations(tokens), null, 2)}\n`);
}
