import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { VolumeDown, VolumeUp } from "@mui/icons-material";

import { BCStack } from "@components/BCStack";
import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUISlider } from "./BCMUISlider";

const meta: Meta<typeof BCMUISlider> = {
  tags: ["autodocs"],
  title: "Material UI/Slider",
  component: BCMUISlider,
};

export default meta;
type Story = StoryObj<typeof BCMUISlider>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-slider/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: (args) => {
    const [value, setValue] = React.useState<number>(30);

    const handleChange = (event: Event, newValue: number | number[]) => {
      setValue(newValue as number);
    };

    return (
      <BCMUIBox sx={{ width: 200 }}>
        <BCStack spacing={2} direction="row" sx={{ mb: 1 }} alignItems="center">
          <VolumeDown />
          <BCMUISlider {...args} aria-label="Volume" value={value} onChange={handleChange} />
          <VolumeUp />
        </BCStack>
      </BCMUIBox>
    );
  },
};
