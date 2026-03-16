import {
  ListItemText as MUIListItemText,
  ListItemTextProps as MUIListItemTextProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type ListItemTextProps = Omit<
// MUIListItemTextProps,
// 'ref' | 'component'
// >;

export const BCMUIListItemText = ({ ...rest }: MUIListItemTextProps) => (
  <MUIListItemText {...rest} />
);
