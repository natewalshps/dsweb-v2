import { Tabs as MUITabs, TabsProps as MUITabsProps } from "@mui/material";

export const BCTabs = ({ ...rest }: MUITabsProps) => <MUITabs {...rest} />;

export default BCTabs;

export type { TabsProps as BCTabsProps } from "@mui/material";
