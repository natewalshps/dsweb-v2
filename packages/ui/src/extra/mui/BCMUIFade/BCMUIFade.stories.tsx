import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIFormControlLabel } from "../BCMUIFormControlLabel/BCMUIFormControlLabel";
import { BCMUISwitch } from "../BCMUISwitch/BCMUISwitch";
import { BCMUICard } from "../BCMUICard/BCMUICard";

import { BCMUIFade } from "./BCMUIFade";

const meta: Meta<typeof BCMUIFade> = {
  tags: ["autodocs"],
  title: "Material UI/Fade",
  component: BCMUIFade,
};

export default meta;
type Story = StoryObj<typeof BCMUIFade>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/transitions/#fade">found here.</a>
 */
export const Playground: Story = {
  args: {
    in: false,
  },
  render: function render(args) {
    // const [, updateArgs] = useArgs();
    const [checked, setChecked] = React.useState(false);

    const handleChange = () => {
      setChecked((prev) => !prev);
    };

    return (
      <BCMUIBox sx={{ height: 180 }}>
        <BCMUIFormControlLabel
          control={
            <BCMUISwitch
              checked={checked}
              onChange={() => {
                handleChange();
              }}
            />
          }
          label="Show"
        />
        <BCMUIBox sx={{ display: "flex" }}>
          <BCMUIFade {...args}>
            <BCMUICard sx={{ width: 100, height: 100, bgcolor: "primary.main" }} />
          </BCMUIFade>
        </BCMUIBox>
      </BCMUIBox>
    );
  },
};
