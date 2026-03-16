import { Popover as MUIPopover, PopoverProps as MUIPopoverProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCPopoverProps = Omit<
// MUIPopoverProps,
// 'ref' | 'component'
// >;

export const BCMUIPopover = ({ ...rest }: MUIPopoverProps) => <MUIPopover {...rest} />;
