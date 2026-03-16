import { type BreakpointsOptions } from "@mui/material";
import { type BreakpointsTokens } from "@/types/generated/BreakpointsTokens";

export const breakpointsFromTokens = (
  breakpointsTokens: BreakpointsTokens
): BreakpointsOptions => ({
  values: {
    xs: 0,
    sm: Number.parseInt(breakpointsTokens.narrowTablet, 10),
    md: Number.parseInt(breakpointsTokens.tablet, 10),
    lg: Number.parseInt(breakpointsTokens.desktop, 10),
    xl: Number.parseInt(breakpointsTokens.desktopHd, 10),
  },
});
