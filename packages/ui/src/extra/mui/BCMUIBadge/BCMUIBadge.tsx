import { Badge as MUIBadge, BadgeProps as MUIBadgeProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCBadgeProps = Omit<
// MUIBadgeProps,
// 'ref' | 'component'
// >;

export const BCMUIBadge = ({ ...rest }: MUIBadgeProps) => <MUIBadge {...rest} />;
