import { styled } from "@mui/material/styles";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";
import IconButton from "@mui/material/IconButton";

/* ---------- Styled Components ---------- */

export const DrawerHeader = styled(BCBox, {
  shouldForwardProp: (prop) => prop !== "$titleAlign",
})<{ $titleAlign?: "left" | "center" }>(({ theme, $titleAlign = "left" }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: $titleAlign === "center" ? "center" : "space-between",
  padding: theme.spacing(2, 3),
  flexShrink: 0,
  position: "relative",
}));

export const DrawerTitle = styled(BCTypography)(({ theme }) => ({
  fontSize: theme.typography.h5.fontSize,
  fontWeight: 700,
  color: theme.palette.text.primary,
  lineHeight: theme.typography.h5.lineHeight,
  flex: 1,
  [theme.breakpoints.down("sm")]: {
    fontWeight: 700,
  },
}));

export const DrawerContent = styled(BCBox)(({ theme }) => ({
  padding: `${theme.spacing(1)} ${theme.spacing(3)}`,
  flex: 1,
  overflowY: "auto",
  fontFamily: theme.typography.fontFamily,
}));

export const CloseButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.primary.dark,
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));
