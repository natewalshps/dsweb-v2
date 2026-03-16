import { Skeleton as MUISkeleton, SkeletonProps as MUISkeletonProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSkeletonProps = Omit<
// MUISkeletonProps,
// 'ref' | 'component'
// >;

export const BCMUISkeleton = ({ ...rest }: MUISkeletonProps) => <MUISkeleton {...rest} />;
