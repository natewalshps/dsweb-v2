import {
  SwipeableDrawer as MUISwipeableDrawer,
  SwipeableDrawerProps as MUISwipeableDrawerProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSwipeableDrawerProps = Omit<
// MUISwipeableDrawerProps,
// 'ref' | 'component'
// >;

export const BCMUISwipeableDrawer = ({ ...rest }: MUISwipeableDrawerProps) => (
  <MUISwipeableDrawer {...rest} />
);
