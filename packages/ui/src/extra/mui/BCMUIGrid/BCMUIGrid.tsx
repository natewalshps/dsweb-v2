import { Grid as MUIGrid, GridProps as MUIGridProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCGridProps = Omit<
// MUIGridProps,
// 'ref' | 'component'
// >;

export const BCMUIGrid = ({ ...rest }: MUIGridProps) => <MUIGrid {...rest} />;
