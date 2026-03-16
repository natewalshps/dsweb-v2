import {
  CircularProgress as MUICircularProgress,
  CircularProgressProps as MUICircularProgressProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCircularProgressProps = Omit<
// MUICircularProgressProps,
// 'ref' | 'component'
// >;

export const BCCircularProgress = ({ ...rest }: MUICircularProgressProps) => (
  <MUICircularProgress {...rest} />
);

export default BCCircularProgress;

export type { CircularProgressProps as BCCircularProgressProps } from "@mui/material";
