import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIInputLabel } from "../BCMUIInputLabel/BCMUIInputLabel";
import { BCMUIInput } from "../BCMUIInput/BCMUIInput";
import { BCMUIFormHelperText } from "../BCMUIFormHelperText/BCMUIFormHelperText";

import { BCMUIFormControl } from "./BCMUIFormControl";

const meta: Meta<typeof BCMUIFormControl> = {
  tags: ["autodocs"],
  title: "Material UI/FormControl",
  component: BCMUIFormControl,
};

export default meta;
type Story = StoryObj<typeof BCMUIFormControl>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/LINK-HERE/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIInputLabel key="input-label" htmlFor="my-input">
        Email address
      </BCMUIInputLabel>,
      <BCMUIInput key="input" id="my-input" aria-describedby="my-helper-text" />,
      <BCMUIFormHelperText key="helper-text" id="my-helper-text">
        {"We'll never share your email."}
      </BCMUIFormHelperText>,
    ],
  },
};
