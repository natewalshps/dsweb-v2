import { Tab as MUITab, TabProps as MUITabProps } from "@mui/material";

export const BCTab = ({ ...rest }: MUITabProps) => <MUITab {...rest} />;

export default BCTab;

export type { TabProps as BCTabProps } from "@mui/material";
