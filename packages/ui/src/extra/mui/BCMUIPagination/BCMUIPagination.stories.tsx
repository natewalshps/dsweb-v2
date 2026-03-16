import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIPagination } from "./BCMUIPagination";

const meta: Meta<typeof BCMUIPagination> = {
  tags: ["autodocs"],
  title: "Material UI/Pagination",
  component: BCMUIPagination,
};

export default meta;
type Story = StoryObj<typeof BCMUIPagination>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-pagination/">found here.</a>
 */
export const Playground: Story = {
  args: {
    count: 10,
    color: "primary",
    size: "medium",
    variant: "text",
  },
};
