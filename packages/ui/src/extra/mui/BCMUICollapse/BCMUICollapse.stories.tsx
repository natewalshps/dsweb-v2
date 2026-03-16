import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIFormControlLabel } from "../BCMUIFormControlLabel/BCMUIFormControlLabel";
import { BCMUISwitch } from "../BCMUISwitch/BCMUISwitch";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUICardContent } from "../BCMUICardContent/BCMUICardContent";
import { BCMUICard } from "../BCMUICard/BCMUICard";

import { BCMUICollapse } from "./BCMUICollapse";

const meta: Meta<typeof BCMUICollapse> = {
  tags: ["autodocs"],
  title: "Material UI/Collapse",
  component: BCMUICollapse,
};

export default meta;
type Story = StoryObj<typeof BCMUICollapse>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/transitions/#collapse">found here.</a>
 */
export const Playground: Story = {
  args: {
    orientation: "vertical",
  },
  render: function render(args) {
    const [checked, setChecked] = React.useState(false);

    const handleChange = () => {
      setChecked((prev) => !prev);
    };

    return (
      <BCMUIBox sx={{ height: 300 }}>
        <BCMUIFormControlLabel
          control={<BCMUISwitch checked={checked} onChange={handleChange} />}
          label="Show"
        />
        <div>
          <BCMUICollapse {...args} in={checked}>
            <BCMUICard>
              <BCMUICardContent>
                <BCMUITypography>Collapse content</BCMUITypography>
              </BCMUICardContent>
            </BCMUICard>
          </BCMUICollapse>
        </div>
      </BCMUIBox>
    );
  },
};
