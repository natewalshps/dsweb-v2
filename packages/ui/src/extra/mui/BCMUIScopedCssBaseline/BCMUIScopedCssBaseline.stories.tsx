import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIScopedCssBaseline } from "./BCMUIScopedCssBaseline";

const meta: Meta<typeof BCMUIScopedCssBaseline> = {
  tags: ["autodocs"],
  title: "Material UI/ScopedCssBaseline",
  component: BCMUIScopedCssBaseline,
};

export default meta;
type Story = StoryObj<typeof BCMUIScopedCssBaseline>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-css-baseline/#scoping-on-children">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
