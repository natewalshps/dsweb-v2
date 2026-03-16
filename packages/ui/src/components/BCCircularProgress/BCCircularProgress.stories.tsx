import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCCircularProgress } from "./index";

const meta: Meta<typeof BCCircularProgress> = {
  tags: ["autodocs"],
  title: "Components/BCCircularProgress",
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  component: BCCircularProgress,
};

export default meta;
type Story = StoryObj<typeof BCCircularProgress>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/circular-progress/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  parameters: {
    docs: {
      source: {
        code: `<BCCircularProgress {...args} />`,
      },
    },
  },
};
