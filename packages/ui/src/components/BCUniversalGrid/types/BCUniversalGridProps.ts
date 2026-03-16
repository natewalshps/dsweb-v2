import { GridProps } from "@mui/material";
import { Breakpoint } from "@mui/system";
// MUI v5 specific props
export interface GridV5Props extends GridProps {
  xs?: number | boolean | "auto";
  sm?: number | boolean | "auto";
  md?: number | boolean | "auto";
  lg?: number | boolean | "auto";
  xl?: number | boolean | "auto";
  item?: boolean;
  zeroMinWidth?: boolean;
}

type ResponsiveStyleValue<T> = T | (T | null)[] | { [key in Breakpoint]?: T | null };
export type GridOffset = "auto" | number;
export type GridSize = "auto" | "grow" | number | false;

// MUI v6+ specific props
export interface GridV6Props extends GridProps {
  size?: ResponsiveStyleValue<GridSize>;
  offset?: ResponsiveStyleValue<GridOffset>;
  unstable_level?: number;
}
