import {
  ListItemSecondaryAction as MUIListItemSecondaryAction,
  ListItemSecondaryActionProps as MUIListItemSecondaryActionProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type ListItemSecondaryActionProps = Omit<
// MUIListItemSecondaryActionProps,
// 'ref' | 'component'
// >;

export const BCMUIListItemSecondaryAction = ({ ...rest }: MUIListItemSecondaryActionProps) => (
  <MUIListItemSecondaryAction {...rest} />
);
