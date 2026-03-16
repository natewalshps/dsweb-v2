import { useMediaQuery, useTheme } from "@mui/material";

export type Breakpoint = "sm" | "md" | "lg" | "xl";

export function useMobile(breakpoint: Breakpoint = "md") {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.down(breakpoint));
}
