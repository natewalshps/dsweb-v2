import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";
import { BCTabs } from "./index";
import { BCTab } from "./BCTab";
import { TabPanelProps } from "./types/BCTabsProps";

// import BCTabsExampleCode from "./examples/BCTabs/BCTabs.example.tsx?raw";

const meta: Meta<typeof BCTabs> = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  title: "Navigation/Tabs",
  component: BCTabs,
};

export default meta;
type Story = StoryObj<typeof BCTabs>;

const CustomTabPanel = ({ children, value, index, ...other }: TabPanelProps) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`simple-tabpanel-${index}`}
    aria-labelledby={`simple-tab-${index}`}
    {...other}
  >
    {value === index && (
      <BCBox sx={{ p: 3 }}>
        <BCTypography>{children}</BCTypography>
      </BCBox>
    )}
  </div>
);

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

const render = (args: React.ComponentProps<typeof BCTabs>) => {
  const [{ value }, updateArgs] = useArgs();
  return (
    <BCBox sx={{ width: "fit-content" }}>
      <BCBox sx={{ borderBottom: 1, borderColor: "divider" }}>
        <BCTabs
          {...args}
          value={value}
          onChange={(_event: React.SyntheticEvent, newValue: number) => {
            updateArgs({ value: newValue });
          }}
          aria-label="basic tabs example"
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "#ff6200",
            },
            "& .MuiTab-root": {
              fontWeight: "500",
              fontSize: "16px",
              color: "#323334",
              textTransform: "none",
            },
            "& .MuiTab-root.Mui-selected": {
              color: "primary.main",
            },
          }}
        >
          <BCTab label="Overview" {...a11yProps(0)} />
          <BCTab label="Member Info" {...a11yProps(1)} />
          <BCTab label="Claims" {...a11yProps(2)} />
          <BCTab label="Authorizations & Overrides" {...a11yProps(3)} />
        </BCTabs>
      </BCBox>
      <CustomTabPanel value={value} index={0}>
        Overview
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        Member Info
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        Claims
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        Authorizations & Overrides
      </CustomTabPanel>
    </BCBox>
  );
};

/**
 * Playground
 */
export const Playground: Story = {
  args: {
    value: 0,
  },
  parameters: {
    docs: {
      source: {
        code: "No Code Sample",
      },
    },
  },
  render,
};

/**
 * Basic tabs
 */
export const Basic: Story = {
  args: {
    value: 0,
  },
  parameters: {
    docs: {
      source: {
        code: "No Code Sample",
      },
    },
  },
  render,
};

/**
 * Scrollable tabs
 */
export const Scrollable: Story = {
  args: {
    value: 0,
    variant: "scrollable",
    scrollButtons: "auto",
  },
  render,
};

/**
 * Centered tabs
 */
export const Centered: Story = {
  args: {
    value: 0,
    centered: true,
  },
  render,
};
