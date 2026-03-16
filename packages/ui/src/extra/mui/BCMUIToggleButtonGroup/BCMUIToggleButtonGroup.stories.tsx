import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";

import { BCMUIToggleButton } from "../BCMUIToggleButton/BCMUIToggleButton";

import { BCMUIToggleButtonGroup } from "./BCMUIToggleButtonGroup";

const meta: Meta<typeof BCMUIToggleButtonGroup> = {
  tags: ["autodocs"],
  title: "Material UI/ToggleButtonGroup",
  component: BCMUIToggleButtonGroup,
};

export default meta;
type Story = StoryObj<typeof BCMUIToggleButtonGroup>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-toggle-button">found here.</a>
 */
export const Playground: Story = {
  args: {
    value: "left",
  },
  render: (_args) => {
    const [{ value }, updateArgs] = useArgs();

    return (
      <BCMUIToggleButtonGroup
        value={value}
        exclusive
        onChange={(event: React.MouseEvent<HTMLElement>, newValue: string | null) => {
          updateArgs({ value: newValue });
        }}
        aria-label="text alignment"
      >
        <BCMUIToggleButton value="left" aria-label="left aligned">
          <FormatAlignLeftIcon />
        </BCMUIToggleButton>
        <BCMUIToggleButton value="center" aria-label="centered">
          <FormatAlignCenterIcon />
        </BCMUIToggleButton>
        <BCMUIToggleButton value="right" aria-label="right aligned">
          <FormatAlignRightIcon />
        </BCMUIToggleButton>
        <BCMUIToggleButton value="justify" aria-label="justified" disabled>
          <FormatAlignJustifyIcon />
        </BCMUIToggleButton>
      </BCMUIToggleButtonGroup>
    );
  },
};
