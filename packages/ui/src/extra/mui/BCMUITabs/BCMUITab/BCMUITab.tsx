import { Tab as MUITab, TabProps as MUITabProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type TabProps = Omit<
// MUITabProps,
// 'ref' | 'component'
// >;

export const BCMUITab = ({ ...rest }: MUITabProps) => <MUITab {...rest} />;
