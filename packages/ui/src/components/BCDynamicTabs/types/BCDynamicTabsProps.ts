/* eslint-disable @typescript-eslint/no-explicit-any */
import { TabProps, TabsProps } from "@mui/material";
import { ReactNode, ComponentProps } from "react";
export interface BCDynamicTabProps {
  id: string;
  tabProps: TabProps;
  tabPanelProps?: ComponentProps<"div"> & { value: any };
  body: ReactNode;
  "data-testid"?: string;
}

export interface BCDynamicTabsProps extends TabsProps {
  /**
   * Required. Array of objects that contains all data for the tabs and their corresponding panels.
   * Each object should contain all content/data needed for one tab and its corresponding panel.
   * Each object within the array will generate one tab and its corresponding panel.
   * Recommended usage is to have 2 - 5 tabs and panels. If you need more than 5 tabs/panels, or fewer than 2, then something else should be used.
   */
  tabs: BCDynamicTabProps[];
}
