import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIFormControl } from "../BCMUIFormControl/BCMUIFormControl";
import { BCMUIMenuItem } from "../BCMUIMenuItem/BCMUIMenuItem";
import { BCMUIInputLabel } from "../BCMUIInputLabel/BCMUIInputLabel";

import { BCMUISelect } from "./BCMUISelect";

const meta: Meta<typeof BCMUISelect> = {
  tags: ["autodocs"],
  title: "Material UI/Select",
  component: BCMUISelect,
};

export default meta;
type Story = StoryObj<typeof BCMUISelect>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-select/">found here.</a>
 */
export const Playground: Story = {
  args: {
    labelId: "demo-simple-select-label",
    id: "demo-simple-select",
    value: "",
    label: "Age",
    native: false,
    MenuProps: {
      classes: {
        paper: "skyline-custom-select",
      },
    },
  },
  render: (args) => {
    const [_, updateArgs] = useArgs();

    return (
      <BCMUIBox sx={{ minWidth: 120 }}>
        <BCMUIFormControl fullWidth>
          <BCMUIInputLabel id="demo-simple-select-label">{args.label}</BCMUIInputLabel>
          <BCMUISelect
            {...args}
            onChange={(event) => {
              updateArgs({ value: event.target.value });
            }}
          >
            <BCMUIMenuItem value={10}>Ten</BCMUIMenuItem>
            <BCMUIMenuItem value={20}>Twenty</BCMUIMenuItem>
            <BCMUIMenuItem value={30}>Thirty</BCMUIMenuItem>
          </BCMUISelect>
        </BCMUIFormControl>
      </BCMUIBox>
    );
  },
};
