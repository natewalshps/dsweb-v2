import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import SettingsIcon from "@mui/icons-material/Settings";

import { BCMUIStepIcon } from "./BCMUIStepIcon";

const meta: Meta<typeof BCMUIStepIcon> = {
  tags: ["autodocs"],
  title: "Material UI/StepIcon",
  component: BCMUIStepIcon,
  parameters: {
    controls: {
      exclude: ["icon"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIStepIcon>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/step-icon/">found here.</a>
 */
export const Playground: Story = {
  args: {
    icon: <SettingsIcon />,
  },
};
