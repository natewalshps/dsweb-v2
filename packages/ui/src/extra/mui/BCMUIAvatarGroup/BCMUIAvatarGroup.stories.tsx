import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIAvatar } from "../BCMUIAvatar/BCMUIAvatar";

import { BCMUIAvatarGroup } from "./BCMUIAvatarGroup";

const meta: Meta<typeof BCMUIAvatarGroup> = {
  tags: ["autodocs"],
  title: "Material UI/AvatarGroup",
  component: BCMUIAvatarGroup,
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIAvatarGroup>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-avatar/#grouped">found here.</a>
 */
export const Playground: Story = {
  args: {
    max: 4,
    children: [
      <BCMUIAvatar key="1" alt="Remy Sharp" src="https://mui.com/static/images/avatar/1.jpg" />,
      <BCMUIAvatar key="2" alt="Travis Howard" src="https://mui.com/static/images/avatar/2.jpg" />,
      <BCMUIAvatar key="3" alt="Cindy Baker" src="https://mui.com/static/images/avatar/3.jpg" />,
      <BCMUIAvatar key="4" alt="Agnes Walker" src="https://mui.com/static/images/avatar/4.jpg" />,
      <BCMUIAvatar
        key="5"
        alt="Trevor Henderson"
        src="https://mui.com/static/images/avatar/5.jpg"
      />,
    ],
  },
};
