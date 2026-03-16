import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import CheckIcon from "@mui/icons-material/Check";

import { BCMUIToggleButton } from "./BCMUIToggleButton";

const meta: Meta<typeof BCMUIToggleButton> = {
  tags: ["autodocs"],
  title: "Material UI/ToggleButton",
  component: BCMUIToggleButton,
  parameters: {
    controls: {
      exclude: ["children"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIToggleButton>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-toggle-button/#standalone-toggle-button">found here.</a>
 */
export const Playground: Story = {
  args: {
    value: "check",
    selected: false,
    children: <CheckIcon />,
  },
  render: (args) => {
    const [{ selected }, updateArgs] = useArgs();
    return (
      <BCMUIToggleButton
        {...args}
        onChange={() => {
          updateArgs({ selected: !selected });
        }}
      />
    );
  },
};
