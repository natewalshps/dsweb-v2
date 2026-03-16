import {
  LinearProgress as MUILinearProgress,
  LinearProgressProps as MUILinearProgressProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCLinearProgressProps = Omit<
// MUILinearProgressProps,
// 'ref' | 'component'
// >;

export const BCMUILinearProgress = ({ ...rest }: MUILinearProgressProps) => (
  <MUILinearProgress {...rest} />
);
