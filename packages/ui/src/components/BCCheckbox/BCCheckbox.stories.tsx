import type { Meta, StoryObj } from "@storybook/react";
import { BCCheckbox } from "./BCCheckbox";
import React, { useState } from "react";
import { BCBox } from "@components/BCBox";
import { BCFormControlLabel } from "@components/BCFormControlLabel";

const meta: Meta<typeof BCCheckbox> = {
  title: "Components/BCCheckbox",
  component: BCCheckbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "BCCheckbox is a wrapper around MUI Checkbox component with support for controlled and uncontrolled states, custom styling, and all standard MUI checkbox features.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: "boolean",
      description: "If true, the checkbox is checked",
    },
    disabled: {
      control: "boolean",
      description: "If true, the checkbox is disabled",
    },
    size: {
      control: "select",
      options: ["small", "medium"],
      description: "The size of the checkbox",
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "info", "success", "warning", "default"],
      description: "The color of the checkbox",
    },
    disableRipple: {
      control: "boolean",
      description: "If true, the ripple effect is disabled",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCCheckbox>;

/**
 * Default checkbox - uncontrolled
 */
export const Default: Story = {
  args: {},
};

/**
 * Controlled checkbox with state management
 */
export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return <BCCheckbox checked={checked} onChange={(_, value) => setChecked(value)} />;
  },
};

/**
 * Checkbox with label using BCFormControlLabel
 */
export const WithLabel: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <BCFormControlLabel
        control={<BCCheckbox checked={checked} onChange={(_, value) => setChecked(value)} />}
        label="Accept terms and conditions"
      />
    );
  },
};

/**
 * Checked state
 */
export const Checked: Story = {
  args: {
    checked: true,
    onChange: () => {},
  },
};

/**
 * Unchecked state
 */
export const Unchecked: Story = {
  args: {
    checked: false,
    onChange: () => {},
  },
};

/**
 * Disabled checkbox
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

/**
 * Disabled and checked
 */
export const DisabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
    onChange: () => {},
  },
};

/**
 * Small size checkbox
 */
export const Small: Story = {
  args: {
    size: "small",
  },
};

/**
 * Medium size checkbox (default)
 */
export const Medium: Story = {
  args: {
    size: "medium",
  },
};

/**
 * Secondary color
 */
export const SecondaryColor: Story = {
  args: {
    checked: true,
    color: "secondary",
    onChange: () => {},
  },
};

/**
 * Error color
 */
export const ErrorColor: Story = {
  args: {
    checked: true,
    color: "error",
    onChange: () => {},
  },
};

/**
 * Success color
 */
export const SuccessColor: Story = {
  args: {
    checked: true,
    color: "success",
    onChange: () => {},
  },
};

/**
 * Without ripple effect
 */
export const NoRipple: Story = {
  args: {
    disableRipple: true,
  },
};

/**
 * With custom box styling
 */
export const WithBoxStyling: Story = {
  args: {
    checkboxBoxStyling: {
      padding: "16px",
      backgroundColor: "#f5f5f5",
      borderRadius: "8px",
    },
  },
};

/**
 * Multiple checkboxes in a group
 */
export const CheckboxGroup: Story = {
  render: () => {
    const [state, setState] = useState({
      option1: true,
      option2: false,
      option3: false,
    });

    const handleChange =
      (name: keyof typeof state) => (_: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
        setState((prev) => ({ ...prev, [name]: checked }));
      };

    return (
      <BCBox sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <BCFormControlLabel
          control={<BCCheckbox checked={state.option1} onChange={handleChange("option1")} />}
          label="Option 1"
        />
        <BCFormControlLabel
          control={<BCCheckbox checked={state.option2} onChange={handleChange("option2")} />}
          label="Option 2"
        />
        <BCFormControlLabel
          control={<BCCheckbox checked={state.option3} onChange={handleChange("option3")} />}
          label="Option 3"
        />
      </BCBox>
    );
  },
};

/**
 * Indeterminate state (for "select all" patterns)
 */
export const Indeterminate: Story = {
  render: () => {
    const [checked, setChecked] = useState([true, false]);

    const handleParentChange = (_: React.ChangeEvent<HTMLInputElement>, isChecked: boolean) => {
      setChecked([isChecked, isChecked]);
    };

    const handleChild1Change = (_: React.ChangeEvent<HTMLInputElement>, isChecked: boolean) => {
      setChecked([isChecked, checked[1]]);
    };

    const handleChild2Change = (_: React.ChangeEvent<HTMLInputElement>, isChecked: boolean) => {
      setChecked([checked[0], isChecked]);
    };

    const allChecked = checked.every(Boolean);
    const someChecked = checked.some(Boolean) && !allChecked;

    return (
      <BCBox sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
        <BCFormControlLabel
          control={
            <BCCheckbox
              checked={allChecked}
              indeterminate={someChecked}
              onChange={handleParentChange}
            />
          }
          label="Select All"
        />
        <BCBox sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
          <BCFormControlLabel
            control={<BCCheckbox checked={checked[0]} onChange={handleChild1Change} />}
            label="Child 1"
          />
          <BCFormControlLabel
            control={<BCCheckbox checked={checked[1]} onChange={handleChild2Change} />}
            label="Child 2"
          />
        </BCBox>
      </BCBox>
    );
  },
};
