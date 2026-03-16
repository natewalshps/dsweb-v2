import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUITypography } from "./BCMUITypography";

const meta: Meta<typeof BCMUITypography> = {
  tags: ["autodocs"],
  title: "Material UI/Typography",
  component: BCMUITypography,
};

export default meta;
type Story = StoryObj<typeof BCMUITypography>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-typography/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: "Typography text",
  },
};
