import type { Meta, StoryObj } from "@storybook/react-vite";
import MailIcon from "@mui/icons-material/Mail";

import { BCMUIBadge } from "./BCMUIBadge";

const meta: Meta<typeof BCMUIBadge> = {
  tags: ["autodocs"],
  title: "Material UI/Badge",
  component: BCMUIBadge,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIBadge>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-badge/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [<MailIcon key="1" color="action" />],
    badgeContent: 4,
    color: "primary",
  },
};
