import { styled } from "@mui/material/styles";
import { BCBox } from "@components/BCBox";
import { BCButton } from "@components/BCButton";
import { BCTypography } from "@components/BCTypography";
import { BCListItem } from "@components/BCListItem";
import { BCListItemIcon } from "@components/BCListItemIcon";
import { BCListItemText } from "@components/BCListItemText";
import { BCCheckbox } from "@components/BCCheckbox";
import { BCMUIPaper } from "@extra/mui/BCMUIPaper/BCMUIPaper";
import { BCMUIPopover } from "@extra/mui/BCMUIPopover/BCMUIPopover";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

/* ---------- Icon ---------- */
export const ViewColumnIcon = styled(ViewColumnOutlinedIcon)(({ theme }) => ({
  "&.MuiSvgIcon-root": {
    width: "1.25rem",
    height: "1.25rem",
  },
  color: theme.palette.text.primary,
}));

export const LockIcon = styled(LockOutlinedIcon)(({ theme }) => ({
  fontSize: 18,
  color: theme.palette.text.primary,
  marginRight: theme.spacing(1),
}));

/* ---------- Main Button ---------- */
interface ColumnsButtonProps {
  isOpen?: boolean;
}

export const ColumnsButton = styled(BCButton, {
  shouldForwardProp: (prop) => prop !== "isOpen",
})<ColumnsButtonProps>(({ theme, isOpen }) => ({
  width: "9rem",
  height: "2.375rem",
  borderRadius: "999px",
  textTransform: "none",
  border: `2px solid ${theme.palette.text.primary}`,
  color: theme.palette.text.primary,
  backgroundColor: isOpen ? theme.palette.grey[200] : "transparent",
  fontWeight: 700,
  padding: "0.25rem 0.75rem",
  fontSize: "1rem",
  "&:hover": {
    border: `2px solid ${theme.palette.text.primary}`,
    backgroundColor: theme.palette.action.hover,
  },
}));

export const ColumnsButtonText = styled(BCTypography)(({ theme }) => ({
  height: "1.25rem",
  lineHeight: "140%",
  fontSize: "0.875rem",
  fontWeight: 700,
  fontStyle: "bold",
  color: theme.palette.text.primary,
  textTransform: "none",
}));

/* ---------- Popover ---------- */
export const Popover = styled(BCMUIPopover)(() => ({
  "& .MuiPopover-paper": {
    borderRadius: "8px",
    boxShadow: "rgba(25, 25, 26, 0.16)",
    height: "auto",
    maxHeight: "none",
    overflow: "hidden",
  },
}));

/* ---------- Paper ---------- */
export const Paper = styled(BCMUIPaper)(({ theme }) => ({
  width: "18.75rem",
  backgroundColor: theme.palette.background.paper,
  borderRadius: "8px",
  border: "1px solid #929496",
  boxShadow: "rgba(25, 25, 26, 0.16)",
  padding: "0.75rem 0rem",
}));

/* ---------- List Item ---------- */
interface ListItemProps {
  isDisabled?: boolean;
}

export const ListItem = styled(BCListItem, {
  shouldForwardProp: (prop) => prop !== "isDisabled",
})<ListItemProps>(({ theme, isDisabled }) => ({
  width: "100%",
  height: "2.375rem",
  backgroundColor: isDisabled
    ? theme.palette.action.disabledBackground
    : theme.palette.background.paper,
  gap: "0.5rem",
  "& .MuiListItemButton-root": {
    "&:hover": {
      backgroundColor: isDisabled
        ? theme.palette.action.disabledBackground
        : theme.palette.action.hover,
    },
  },
}));

/* ---------- List Item Icon ---------- */
export const ListItemIcon = styled(BCListItemIcon)(() => ({
  width: "1.5rem",
  minWidth: "1.5rem",
  height: "1.5rem",
  paddingLeft: "1rem",
}));

/* ---------- Checkbox ---------- */
interface CheckboxProps {
  isDisabled?: boolean;
}

export const Checkbox = styled(BCCheckbox, {
  shouldForwardProp: (prop) => prop !== "isDisabled",
})<CheckboxProps>(({ theme, isDisabled }) => ({
  color: isDisabled ? theme.palette.action.disabled : theme.palette.text.primary,
  "&.Mui-checked": {
    color: theme.palette.text.primary,
    "&:hover": {
      color: theme.palette.text.secondary,
    },
  },
}));

/* ---------- List Item Text ---------- */
export const ListItemText = styled(BCListItemText)(({ theme }) => ({
  width: "14.75rem",
  height: "1.25rem",
  fontWeight: 400,
  fontSize: "1rem",
  lineHeight: "1.25rem",
  color: theme.palette.text.primary,
}));

/* ---------- Action Box ---------- */
export const ActionBox = styled(BCBox)(() => ({
  padding: "0.5rem 1rem",
  gap: "1rem",
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "center",
}));

/* ---------- Show All Button ---------- */
export const ShowAllButton = styled(BCButton)(({ theme }) => ({
  width: "7.125rem",
  height: "2rem",
  borderRadius: "999px",
  border: `1px solid ${theme.palette.text.primary}`,
  textTransform: "none",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
    border: `1px solid ${theme.palette.text.primary}`,
  },
  color: theme.palette.text.primary,
}));

/* ---------- Reset Button ---------- */
export const ResetButton = styled(BCButton)(({ theme }) => ({
  width: "8.125rem",
  height: "2rem",
  border: "0px",
  color: theme.palette.text.primary,
  textTransform: "none",
  padding: "0.231rem 0.625rem",
  "&:hover": {
    width: "8.125rem",
    borderRadius: "999px",
    height: "2rem",
    border: `1px solid ${theme.palette.text.primary}`,
    padding: "0.231rem 0.625rem",
  },
}));

/* ---------- Button Typography ---------- */
export const ButtonTypography = styled(BCTypography)(({ theme }) => ({
  height: "1.25rem",
  lineHeight: "140%",
  fontSize: "0.875rem",
  fontWeight: 700,
  fontStyle: "bold",
  color: theme.palette.text.primary,
  textTransform: "none",
}));
