import { alpha } from "@mui/material/styles";
import type { BCTableRowVariant } from "./types/BCTable.types";

export function rowVariantSx(variant: BCTableRowVariant | undefined): any {
  if (!variant || variant === "default") return undefined;
  return (theme: any) => {
    const subtle = theme.vars ? theme.vars.palette.action.hover : theme.palette.action.hover;
    const warn = alpha(theme.palette.warning.main, 0.08);
    const strong = alpha(theme.palette.primary.main, 0.08);
    switch (variant) {
      case "muted":
        return { "& td, & th": { backgroundColor: subtle } };
      case "emphasis":
        return { "& td, & th": { backgroundColor: warn, fontWeight: 600 } };
      case "total": {
        const totalBg = theme.tokens?.table?.row?.total?.background?.color ?? "#FAF8F2";
        return { "&& td, && th": { backgroundColor: `${totalBg} !important`, fontWeight: 600 } };
      }
      case "grandTotal":
        return { "& td, & th": { backgroundColor: strong, fontWeight: 700 } };
      default:
        return undefined;
    }
  };
}

export function sectionBoxRowSx(opts: { isFirst: boolean; isLast: boolean }): any {
  return (theme: any) => {
    const radius = theme.shape.borderRadius;
    const borderColor = theme.palette.divider;
    const base = {
      "& td, & th": {
        borderLeft: `1px solid ${borderColor}`,
        borderRight: `1px solid ${borderColor}`,
        backgroundClip: "padding-box",
      },
    } as any;
    if (opts.isFirst) {
      base["& td, & th"] = { ...base["& td, & th"], borderTop: `1px solid ${borderColor}` };
      base["& td:first-of-type"] = {
        ...(base["& td:first-of-type"] || {}),
        borderTopLeftRadius: radius,
      };
      base["& th:first-of-type"] = {
        ...(base["& th:first-of-type"] || {}),
        borderTopLeftRadius: radius,
      };
      base["& td:last-of-type"] = {
        ...(base["& td:last-of-type"] || {}),
        borderTopRightRadius: radius,
      };
      base["& th:last-of-type"] = {
        ...(base["& th:last-of-type"] || {}),
        borderTopRightRadius: radius,
      };
    }
    if (opts.isLast) {
      base["& td, & th"] = { ...base["& td, & th"], borderBottom: `1px solid ${borderColor}` };
      base["& td:first-of-type"] = {
        ...(base["& td:first-of-type"] || {}),
        borderBottomLeftRadius: radius,
      };
      base["& th:first-of-type"] = {
        ...(base["& th:first-of-type"] || {}),
        borderBottomLeftRadius: radius,
      };
      base["& td:last-of-type"] = {
        ...(base["& td:last-of-type"] || {}),
        borderBottomRightRadius: radius,
      };
      base["& th:last-of-type"] = {
        ...(base["& th:last-of-type"] || {}),
        borderBottomRightRadius: radius,
      };
    }
    return base;
  };
}

function buildCardAlternatingSx(isAccumulator: boolean): any {
  return {
    borderCollapse: "separate" as const,
    borderSpacing: 0,
    "& tbody td, & tbody th": {
      py: "16px",
      px: "20px",
      borderBottom: "none",
      ...(isAccumulator && { borderTop: "none", borderLeft: "none", borderRight: "none" }),
    },
    ...(!isAccumulator && {
      "& tbody tr:nth-of-type(even) td, & tbody tr:nth-of-type(even) th": {
        backgroundColor: "background.secondary",
      },
      "& tbody tr:nth-of-type(even) th:first-of-type": {
        borderTopLeftRadius: "12px",
        borderBottomLeftRadius: "12px",
      },
      "& tbody tr:nth-of-type(even) td:last-of-type": {
        borderTopRightRadius: "12px",
        borderBottomRightRadius: "12px",
      },
    }),
    "& tbody tr th:first-of-type": { borderTopLeftRadius: "12px", borderBottomLeftRadius: "12px" },
    "& tbody tr td:last-of-type": { borderTopRightRadius: "12px", borderBottomRightRadius: "12px" },
  };
}

export interface BuildTableSxOpts {
  card: boolean;
  isAccumulator: boolean;
  hasRowSx: boolean;
  variant: string;
  bordered: boolean;
  stickyFirstCol: boolean;
  isDense: boolean;
}

export function buildTableSx(opts: BuildTableSxOpts): any {
  const { card, isAccumulator, hasRowSx, variant, bordered, stickyFirstCol, isDense } = opts;

  const stripedSx =
    variant === "striped"
      ? {
          "& tbody tr:nth-of-type(even)": {
            backgroundColor: (theme: any) =>
              theme.vars ? theme.vars.palette.action.hover : theme.palette.action.hover,
          },
        }
      : undefined;

  const borderedSx = bordered
    ? {
        "& td, & th": { borderColor: "divider", borderBottomWidth: 1, borderBottomStyle: "solid" },
      }
    : undefined;

  const stickyColSx = stickyFirstCol
    ? {
        "& tbody td, & tbody th, & thead th": { position: "relative" },
        "& tbody td:first-of-type, & tbody th:first-of-type, & thead th:first-of-type": {
          position: "sticky",
          left: 0,
          zIndex: 1,
          backgroundColor: "background.paper",
        },
      }
    : undefined;

  return {
    ...(card ? buildCardAlternatingSx(isAccumulator) : {}),
    ...(hasRowSx && !card ? { borderCollapse: "separate", borderSpacing: 0 } : {}),
    ...(stripedSx || {}),
    ...(borderedSx || {}),
    ...(stickyColSx || {}),
    ...(isDense ? { "& td, & th": { py: 0.75 } } : {}),
    "& thead th": {
      fontWeight: 500,
      fontSize: "16px",
      color: "grey.600",
      borderBottomColor: "grey.500",
    },
  };
}
