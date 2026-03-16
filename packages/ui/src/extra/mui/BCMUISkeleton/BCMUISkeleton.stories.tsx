import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCStack } from "@components/BCStack";

import { BCMUISkeleton } from "./BCMUISkeleton";

const meta: Meta<typeof BCMUISkeleton> = {
  tags: ["autodocs"],
  title: "Material UI/Skeleton",
  component: BCMUISkeleton,
};

export default meta;
type Story = StoryObj<typeof BCMUISkeleton>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-skeleton/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: (args) => (
    <BCStack spacing={1}>
      <BCMUISkeleton {...args} />
      {/* For variant="text", adjust the height via font-size */}
      <BCMUISkeleton {...args} variant="text" sx={{ fontSize: "1rem" }} />

      {/* For other variants, adjust the size with `width` and `height` */}
      <BCMUISkeleton {...args} variant="circular" width={40} height={40} />
      <BCMUISkeleton {...args} variant="rectangular" width={210} height={60} />
      <BCMUISkeleton {...args} variant="rounded" width={210} height={60} />
    </BCStack>
  ),
};
