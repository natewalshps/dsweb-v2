import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUITabs } from "./BCMUITabs";
import { BCMUITab } from "./BCMUITab/BCMUITab";

const meta: Meta<typeof BCMUITabs> = {
  tags: ["autodocs"],
  title: "Material UI/Tabs",
  component: BCMUITabs,
};

export default meta;
type Story = StoryObj<typeof BCMUITabs>;

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <BCMUIBox sx={{ p: 3 }}>
          <BCMUITypography>{children}</BCMUITypography>
        </BCMUIBox>
      )}
    </div>
  );
};

interface A11yProps {
  id: string;
  "aria-controls": string;
}
function a11yProps(index: number): A11yProps {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-tabs/">found here.</a>
 */
export const Playground: Story = {
  args: {
    value: 0,
  },
  render: (args) => {
    const [{ value }, updateArgs] = useArgs();
    return (
      <BCMUIBox sx={{ width: "fit-content" }}>
        <BCMUIBox sx={{ borderBottom: 1, borderColor: "divider" }}>
          <BCMUITabs
            {...args}
            value={value}
            onChange={(event: React.SyntheticEvent, newValue: number) => {
              updateArgs({ value: newValue });
            }}
            aria-label="basic tabs example"
          >
            <BCMUITab label="Back Log" {...a11yProps(0)} />
            <BCMUITab label="To Do" {...a11yProps(1)} />
            <BCMUITab label="Done" {...a11yProps(2)} />
            <BCMUITab label="Do it Later" {...a11yProps(3)} />
            <BCMUITab label="Kudos" {...a11yProps(4)} />
          </BCMUITabs>
        </BCMUIBox>
        <CustomTabPanel value={value} index={0}>
          Back Log
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          To Do
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          Done
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          Do it Later
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          Kudos
        </CustomTabPanel>
      </BCMUIBox>
    );
  },
};
