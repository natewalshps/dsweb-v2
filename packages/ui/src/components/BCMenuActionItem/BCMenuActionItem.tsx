import { ListItemIcon, ListItemText, MenuItem, Paper } from "@mui/material";
import { BCStyledDivider } from "@components/BCStyledDivider";
import { BCTypography } from "@components/BCTypography";
import { BCMenuActionItemProps } from "./types/BCMenuActionItemProps";

export default function BCMenuActionItem({
  items,
  width,
  color,
  backgroundColor,
  hoverColor,
  subHeading,
  dividerColor,
  dividerThickness,
}: BCMenuActionItemProps) {
  return (
    <Paper
      sx={{
        width: width,
        maxWidth: "100%",
        borderRadius: 2,
        boxShadow: 3,
        backgroundColor: backgroundColor,
      }}
    >
      {subHeading && (
        <>
          <BCTypography variant="subtitle1" sx={{ px: 2, py: 1 }}>
            {subHeading}
          </BCTypography>
          <BCStyledDivider
            orientation="horizontal"
            variant="fullWidth"
            color={dividerColor}
            thikness={dividerThickness}
          />
        </>
      )}

      {items.map((item) => (
        <MenuItem
          key={item.label}
          onClick={item.onClick}
          disabled={item.disabled}
          sx={{
            ...(color && { color }),
            ...(color && { "& .MuiListItemIcon-root": { color } }),
            ...(hoverColor && {
              "&:hover": { backgroundColor: hoverColor },
            }),
          }}
        >
          {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
          <ListItemText>{item.label}</ListItemText>
        </MenuItem>
      ))}
    </Paper>
  );
}

export { BCMenuActionItem };
