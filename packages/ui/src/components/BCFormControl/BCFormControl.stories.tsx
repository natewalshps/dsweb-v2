import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCFormControl } from "./index";
import { BCMUIFormControlLabel } from "@extra/mui/BCMUIFormControlLabel/BCMUIFormControlLabel";
import { BCMUIFormHelperText } from "@extra/mui/BCMUIFormHelperText/BCMUIFormHelperText";
import { BCMUIFormLabel } from "@extra/mui/BCMUIFormLabel/BCMUIFormLabel";
import { BCSelect } from "@components/BCSelect";
import { BCMenuItem } from "@components/BCMenuItem";
import { BCTextField } from "@components/BCTextField";
import { BCMUIRadio } from "@extra/mui/BCMUIRadio/BCMUIRadio";
import { BCMUIRadioGroup } from "@extra/mui/BCMUIRadioGroup/BCMUIRadioGroup";
import { BCCheckbox } from "@components/BCCheckbox";

// Import example code as raw strings
import BCFormControlDefaultExampleCode from "./examples/BCFormControlDefault.example.tsx?raw";
import BCFormControlErrorExampleCode from "./examples/BCFormControlError.example.tsx?raw";
import BCFormControlDisabledExampleCode from "./examples/BCFormControlDisabled.example.tsx?raw";
import BCFormControlRequiredExampleCode from "./examples/BCFormControlRequired.example.tsx?raw";
import BCFormControlSelectExampleCode from "./examples/BCFormControlSelect.example.tsx?raw";
import BCFormControlRadioExampleCode from "./examples/BCFormControlRadio.example.tsx?raw";
import BCFormControlCheckboxExampleCode from "./examples/BCFormControlCheckbox.example.tsx?raw";

const meta = {
  title: "Components/BCFormControl",
  component: BCFormControl,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["standard", "outlined", "filled"],
      description: "The variant to use",
    },
    size: {
      control: "select",
      options: ["small", "medium"],
      description: "The size of the form control",
    },
    error: {
      control: "boolean",
      description: "If true, the form control will indicate an error",
    },
    disabled: {
      control: "boolean",
      description: "If true, the form control will be disabled",
    },
    required: {
      control: "boolean",
      description: "If true, the form control will indicate required",
    },
  },
} satisfies Meta<typeof BCFormControl>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default form control with text input
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlDefaultExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl>
      <BCMUIFormLabel>Name</BCMUIFormLabel>
      <BCTextField variant="outlined" placeholder="Enter your name" />
      <BCMUIFormHelperText>Enter your full name</BCMUIFormHelperText>
    </BCFormControl>
  ),
};

/**
 * Form control with error state
 */
export const Error: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlErrorExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl error>
      <BCMUIFormLabel>Email</BCMUIFormLabel>
      <BCTextField variant="outlined" placeholder="Enter your email" error />
      <BCMUIFormHelperText>Please enter a valid email address</BCMUIFormHelperText>
    </BCFormControl>
  ),
};

/**
 * Disabled form control
 */
export const Disabled: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlDisabledExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl disabled>
      <BCMUIFormLabel>Disabled Field</BCMUIFormLabel>
      <BCTextField variant="outlined" placeholder="This field is disabled" disabled />
      <BCMUIFormHelperText>This field cannot be edited</BCMUIFormHelperText>
    </BCFormControl>
  ),
};

/**
 * Required form control
 */
export const Required: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlRequiredExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl required>
      <BCMUIFormLabel>Required Field</BCMUIFormLabel>
      <BCTextField variant="outlined" placeholder="This field is required" required />
      <BCMUIFormHelperText>This field is mandatory</BCMUIFormHelperText>
    </BCFormControl>
  ),
};

/**
 * Form control with select dropdown
 */
export const WithSelect: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlSelectExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl sx={{ minWidth: 200 }}>
      <BCMUIFormLabel>Country</BCMUIFormLabel>
      <BCSelect defaultValue="us">
        <BCMenuItem value="us">United States</BCMenuItem>
        <BCMenuItem value="uk">United Kingdom</BCMenuItem>
        <BCMenuItem value="ca">Canada</BCMenuItem>
        <BCMenuItem value="au">Australia</BCMenuItem>
      </BCSelect>
      <BCMUIFormHelperText>Select your country</BCMUIFormHelperText>
    </BCFormControl>
  ),
};

/**
 * Form control with BCRadio buttons
 */
export const WithBCRadio: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlRadioExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl>
      <BCMUIFormLabel>Gender</BCMUIFormLabel>
      <BCMUIRadioGroup defaultValue="female">
        <BCMUIFormControlLabel value="female" control={<BCMUIRadio />} label="Female" />
        <BCMUIFormControlLabel value="male" control={<BCMUIRadio />} label="Male" />
        <BCMUIFormControlLabel value="other" control={<BCMUIRadio />} label="Other" />
      </BCMUIRadioGroup>
      <BCMUIFormHelperText>Select your gender</BCMUIFormHelperText>
    </BCFormControl>
  ),
};

/**
 * Form control with checkbox
 */
export const WithCheckbox: Story = {
  parameters: {
    docs: {
      source: {
        code: BCFormControlCheckboxExampleCode,
      },
    },
  },
  render: () => (
    <BCFormControl>
      <BCMUIFormLabel component="legend">Notifications</BCMUIFormLabel>
      <BCMUIFormControlLabel control={<BCCheckbox defaultChecked />} label="Email notifications" />
      <BCMUIFormControlLabel control={<BCCheckbox />} label="SMS notifications" />
      <BCMUIFormControlLabel control={<BCCheckbox />} label="Push notifications" />
      <BCMUIFormHelperText>Choose your notification preferences</BCMUIFormHelperText>
    </BCFormControl>
  ),
};
