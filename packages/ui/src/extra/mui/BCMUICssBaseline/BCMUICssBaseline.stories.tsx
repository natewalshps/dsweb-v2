import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUICssBaseline } from "./BCMUICssBaseline";

const meta: Meta<typeof BCMUICssBaseline> = {
  tags: ["autodocs"],
  title: "Material UI/CssBaseline",
  component: BCMUICssBaseline,
};

export default meta;
type Story = StoryObj<typeof BCMUICssBaseline>;
/**
 * This component serves as a CSS reset similar to normalize.css, but only for Material-UI components.
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-css-baseline/">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
