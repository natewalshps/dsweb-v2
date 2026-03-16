import { Tabs as MUITabs, TabsProps as MUITabsProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTabsProps = Omit<
// MUITabsProps,
// 'ref' | 'component'
// >;

export const BCMUITabs = ({ ...rest }: MUITabsProps) => <MUITabs {...rest} />;
