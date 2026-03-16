import { Switch as MUISwitch, SwitchProps as MUISwitchProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSwitchProps = Omit<
// MUISwitchProps,
// 'ref' | 'component'
// >;

export const BCMUISwitch = ({ ...rest }: MUISwitchProps) => <MUISwitch {...rest} />;
