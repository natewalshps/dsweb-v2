import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUIGrid } from "./BCMUIGrid";

const meta: Meta<typeof BCMUIGrid> = {
  tags: ["autodocs"],
  title: "Material UI/Grid",
  component: BCMUIGrid,
};

export default meta;
type Story = StoryObj<typeof BCMUIGrid>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-grid/">found here.</a>
 */

const sxStyles = { padding: 1, textAlign: "center", border: "1px solid #ccc" };

export const Playground: Story = {
  args: {
    children: [
      <BCMUIGrid key="item-1" size={8}>
        <BCMUIBox sx={sxStyles}>xs=8</BCMUIBox>
      </BCMUIGrid>,
      <BCMUIGrid key="item-2" size={4}>
        <BCMUIBox sx={sxStyles}>xs=4</BCMUIBox>
      </BCMUIGrid>,
      <BCMUIGrid key="item-3" size={4}>
        <BCMUIBox sx={sxStyles}>xs=4</BCMUIBox>
      </BCMUIGrid>,
      <BCMUIGrid key="item-4" size={8}>
        <BCMUIBox sx={sxStyles}>xs=8</BCMUIBox>
      </BCMUIGrid>,
    ],
  },
  render: (args) => (
    <BCMUIGrid {...args} container spacing={2}>
      {args.children}
    </BCMUIGrid>
  ),
};
