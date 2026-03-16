import {
  LinearProgress as MUILinearProgress,
  LinearProgressProps as MUILinearProgressProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCLinearProgressProps = Omit<
// MUILinearProgressProps,
// 'ref' | 'component'
// >;

export const BCLinearProgress = ({ ...rest }: MUILinearProgressProps) => (
  <MUILinearProgress {...rest} />
);

export default BCLinearProgress;

export type { LinearProgressProps as BCLinearProgressProps } from "@mui/material";
