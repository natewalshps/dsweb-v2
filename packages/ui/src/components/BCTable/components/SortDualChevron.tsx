// SortDualChevron.tsx
import { Box } from "@mui/material";

type Direction = "asc" | "desc";

interface SortDualChevronProps {
  active: boolean;
  direction: Direction; // 'asc' -> up chevron active; 'desc' -> down chevron active
  size?: number; // total height in px (default 18)
  gap?: number; // space between label and icon (px)
  neutral?: string; // default gray for both chevrons
  activeColor?: string; // highlight color for active chevron
}

/**
 * Dual-chevron icon built from the provided SVG paths.
 * By default both chevrons are gray; when `active`, the matching chevron is colored.
 */
export function SortDualChevron({
  active,
  direction,
  size = 18,
  gap = 6,
  neutral = "#CBCCCD", // your screenshot gray
  activeColor = "#0C55B8", // your screenshot blue
}: SortDualChevronProps) {
  const upFill = active && direction === "asc" ? activeColor : neutral;
  const downFill = active && direction === "desc" ? activeColor : neutral;

  // Original viewBox uses height 24, width 12 — keep it intact for proportions.
  const width = (12 / 24) * size;

  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        display: "inline-flex",
        alignItems: "center",
        ml: `${gap}px`,
        width,
        height: size,
        // Slight opacity tweak when inactive (optional)
        opacity: active ? 1 : 0.95,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 12 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <path
          d="M1.76619 10.5C0.988896 10.5 0.508783 9.65203 0.908697 8.9855L5.14251 1.92916C5.53091 1.28182 6.46909 1.28182 6.85749 1.92915L11.0913 8.9855C11.4912 9.65203 11.0111 10.5 10.2338 10.5H1.76619Z"
          fill={upFill}
        />
        <path
          d="M1.76619 13.5C0.988896 13.5 0.508783 14.348 0.908697 15.0145L5.14251 22.0708C5.53091 22.7182 6.46909 22.7182 6.85749 22.0708L11.0913 15.0145C11.4912 14.348 11.0111 13.5 10.2338 13.5H1.76619Z"
          fill={downFill}
        />
      </svg>
    </Box>
  );
}
