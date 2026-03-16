import {
  ListItemText as MUIListItemText,
  ListItemTextProps as MUIListItemTextProps,
} from "@mui/material";

export const BCListItemText = ({ ...rest }: MUIListItemTextProps) => <MUIListItemText {...rest} />;
export type { MUIListItemTextProps as BCListItemTextProps };
