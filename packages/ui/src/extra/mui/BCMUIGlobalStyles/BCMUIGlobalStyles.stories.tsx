import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIGlobalStyles } from "./BCMUIGlobalStyles";

const meta: Meta<typeof BCMUIGlobalStyles> = {
  tags: ["autodocs"],
  title: "Material UI/GlobalStyles",
  component: BCMUIGlobalStyles,
};

export default meta;
type Story = StoryObj<typeof BCMUIGlobalStyles>;
/**
 * This component allows you to add global styles in your application.
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
