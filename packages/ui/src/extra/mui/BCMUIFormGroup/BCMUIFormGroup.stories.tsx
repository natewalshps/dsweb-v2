import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIFormControlLabel } from "../BCMUIFormControlLabel/BCMUIFormControlLabel";
import { BCMUICheckbox } from "../BCMUICheckbox/BCMUICheckbox";

import { BCMUIFormGroup } from "./BCMUIFormGroup";

const meta: Meta<typeof BCMUIFormGroup> = {
  tags: ["autodocs"],
  title: "Material UI/FormGroup",
  component: BCMUIFormGroup,
};

export default meta;
type Story = StoryObj<typeof BCMUIFormGroup>;
/**
 * This component wraps controls such as Checkbox and Switch. It provides compact row layout. For the Radio, you should be using the RadioGroup component instead of this one.
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/form-group/">found here.</a>
 */
export const Playground: Story = {
  args: {
    row: false,
    children: [
      <BCMUIFormControlLabel
        key="label"
        control={<BCMUICheckbox defaultChecked />}
        label="Label"
      />,
      <BCMUIFormControlLabel
        key="required"
        required
        control={<BCMUICheckbox />}
        label="Required"
      />,
      <BCMUIFormControlLabel
        key="disabled"
        disabled
        control={<BCMUICheckbox />}
        label="Disabled"
      />,
    ],
  },
};
