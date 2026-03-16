import { Grow as MUIGrow, GrowProps as MUIGrowProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCGrowProps = Omit<
// MUIGrowProps,
// 'ref' | 'component'
// >;

export const BCMUIGrow = ({ ...rest }: MUIGrowProps) => <MUIGrow {...rest} />;
