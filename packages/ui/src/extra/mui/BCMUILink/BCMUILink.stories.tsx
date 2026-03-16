import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUILink } from "./BCMUILink";

const meta: Meta<typeof BCMUILink> = {
  tags: ["autodocs"],
  title: "Material UI/Link",
  component: BCMUILink,
};

export default meta;
type Story = StoryObj<typeof BCMUILink>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-link/">found here.</a>
 * <br/>
 * Add className="inverse" to component to invert the color of the link.
 */
export const Playground: Story = {
  args: {
    children: "This is a Link",
    href: "#",
    underline: "hover",
    variant: "body1",
  },
};
