import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import SaveIcon from "@mui/icons-material/Save";
import PrintIcon from "@mui/icons-material/Print";
import ShareIcon from "@mui/icons-material/Share";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUISpeedDialAction } from "./BCMUISpeedDialAction/BCMUISpeedDialAction";
import { BCMUISpeedDialIcon } from "./BCMUISpeedDialIcon/BCMUISpeedDialIcon";
import { BCMUISpeedDial } from "./BCMUISpeedDial";

const meta: Meta<typeof BCMUISpeedDial> = {
  tags: ["autodocs"],
  title: "Material UI/SpeedDial",
  component: BCMUISpeedDial,
  parameters: {
    controls: {
      exclude: ["children", "icon"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUISpeedDial>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-speed-dial/">found here.</a>
 */
export const Playground: Story = {
  args: {
    ariaLabel: "SpeedDial basic example",
    sx: { position: "absolute", bottom: 16, right: 16 },
    icon: <BCMUISpeedDialIcon />,
    children: [
      <BCMUISpeedDialAction icon={<FileCopyIcon />} key="Copy" />,
      <BCMUISpeedDialAction icon={<SaveIcon />} key="Save" />,
      <BCMUISpeedDialAction icon={<PrintIcon />} key="Print" />,
      <BCMUISpeedDialAction icon={<ShareIcon />} key="Share" />,
    ],
  },
  render: function render(args) {
    return (
      <BCMUIBox sx={{ height: 320, transform: "translateZ(0px)", flexGrow: 1 }}>
        <BCMUISpeedDial {...args} />
      </BCMUIBox>
    );
  },
};
