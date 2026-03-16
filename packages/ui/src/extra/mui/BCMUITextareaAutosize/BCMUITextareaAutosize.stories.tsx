import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUITextareaAutosize } from "./BCMUITextareaAutosize";

const meta: Meta<typeof BCMUITextareaAutosize> = {
  tags: ["autodocs"],
  title: "Material UI/TextareaAutosize",
  component: BCMUITextareaAutosize,
};

export default meta;
type Story = StoryObj<typeof BCMUITextareaAutosize>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/base-ui/react-textarea-autosize/">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
