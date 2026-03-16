import * as React from "react";
import {
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  Typography,
  AccordionDetails,
} from "@mui/material";
import { useEffect } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { useMobile } from "@hooks/useMobile";

import { BCDynamicTabsProps } from "./types/BCDynamicTabsProps";

export const BCDynamicTabs: React.FC<BCDynamicTabsProps> = (props) => {
  const { tabs } = props;
  const initialTabValue = (props?.value || 0) as number;
  const [value, setValue] = React.useState<number>(initialTabValue);
  const isTabletMobile = useMobile("md");
  function handleChange(event: React.SyntheticEvent, newValue: number) {
    setValue(newValue);
    if (props?.onChange) {
      const { onChange } = props;
      onChange(event, newValue);
    }
  }

  useEffect(() => {
    setValue(initialTabValue);
  }, [initialTabValue]);

  if (isTabletMobile && tabs.length > 2) {
    return (
      <>
        {tabs.map((tab) => {
          return (
            <Accordion key={tab.id} elevation={0}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${tab.id}-content`}
                id={tab.id}
              >
                <Typography>{tab.tabProps.label}</Typography>
              </AccordionSummary>
              <AccordionDetails>{tab.body}</AccordionDetails>
            </Accordion>
          );
        })}
      </>
    );
  }

  return (
    <>
      <Tabs {...props} value={value} onChange={handleChange}>
        {tabs.map((tab) => {
          return (
            <Tab
              id={`tab-${tab.id}`}
              key={tab.id}
              {...tab.tabProps}
              data-testid={`${tab["data-testid"]}-tab`}
              tabIndex={0}
            />
          );
        })}
      </Tabs>
      {tabs.map((tab, index) => {
        const tabPanelValue = (tab.tabPanelProps?.value ?? index) as number;

        return (
          <div
            key={tab.id}
            role="tabpanel"
            hidden={value !== tabPanelValue}
            id={`tabpanel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            {...tab.tabPanelProps}
          >
            {tab.body}
          </div>
        );
      })}
    </>
  );
};
