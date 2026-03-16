import { Popper as MUIPopper, PopperProps as MUIPopperProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCPopperProps = Omit<
// MUIPopperProps,
// 'ref' | 'component'
// >;

export const BCMUIPopper = ({ ...rest }: MUIPopperProps) => <MUIPopper {...rest} />;
