import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIRating } from "./BCMUIRating";

const meta: Meta<typeof BCMUIRating> = {
  tags: ["autodocs"],
  title: "Material UI/Rating",
  component: BCMUIRating,
};

export default meta;
type Story = StoryObj<typeof BCMUIRating>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-rating/">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
