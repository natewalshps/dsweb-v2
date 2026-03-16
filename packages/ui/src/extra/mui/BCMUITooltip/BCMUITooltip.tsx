import { Tooltip as MUITooltip, TooltipProps as MUITooltipProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTooltipProps = Omit<
// MUITooltipProps,
// 'ref' | 'component'
// >;

export const BCMUITooltip = ({ ...rest }: MUITooltipProps) => <MUITooltip {...rest} />;
