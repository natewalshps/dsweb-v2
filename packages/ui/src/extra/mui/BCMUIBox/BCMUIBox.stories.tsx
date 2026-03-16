import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "./BCMUIBox";

const meta: Meta<typeof BCMUIBox> = {
  tags: ["autodocs"],
  title: "Material UI/Box",
  component: BCMUIBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIBox>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/system/react-box/">found here.</a>
 */
export const Playground: Story = {
  args: {
    component: "section",
    sx: { p: 2, border: "1px dashed grey" },
    children: "This is a section container",
  },
};
