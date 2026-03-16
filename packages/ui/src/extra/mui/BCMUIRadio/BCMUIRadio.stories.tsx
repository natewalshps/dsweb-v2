import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUIRadio } from "./BCMUIRadio";

const meta: Meta<typeof BCMUIRadio> = {
  tags: ["autodocs"],
  title: "Material UI/Radio",
  component: BCMUIRadio,
};

export default meta;
type Story = StoryObj<typeof BCMUIRadio>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/joy-ui/react-radio-button/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: (args) => {
    const [selectedValue, setSelectedValue] = React.useState("a");

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setSelectedValue(event.target.value);
    };

    return (
      <BCMUIBox sx={{ display: "flex", gap: 2 }}>
        <BCMUIRadio
          {...args}
          checked={selectedValue === "a"}
          onChange={handleChange}
          value="a"
          name="radio-buttons"
          slotProps={{ input: { "aria-label": "A" } }}
        />
        <BCMUIRadio
          {...args}
          checked={selectedValue === "b"}
          onChange={handleChange}
          value="b"
          name="radio-buttons"
          slotProps={{ input: { "aria-label": "B" } }}
        />
      </BCMUIBox>
    );
  },
};
