import {
  BottomNavigation as MUIBottomNavigation,
  BottomNavigationProps as MUIBottomNavigationProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCBottomNavigationProps = Omit<
// MUIBottomNavigationProps,
// 'ref' | 'component'
// >;

export const BCMUIBottomNavigation = ({ ...rest }: MUIBottomNavigationProps) => (
  <MUIBottomNavigation {...rest} />
);
