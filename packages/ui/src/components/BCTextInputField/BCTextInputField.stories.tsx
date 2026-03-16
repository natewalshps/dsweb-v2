import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCTextInputField } from "./index";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

const meta = {
  title: "Components/BCTextInputField",
  component: BCTextInputField,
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
    label: {
      control: "text",
      description: "The text label displayed on the text field",
    },
    instructionText: {
      control: "text",
      description: "Instruction text displayed above the text field",
    },
    helperText: {
      control: "text",
      description: "Helper text displayed below the text field",
    },
    errorMessage: {
      control: "text",
      description: "Error message displayed below the text field",
    },
  },
} satisfies Meta<typeof BCTextInputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextInputField: Story = {
  args: {
    name: "TextField",
    instructionText: "Some instruction text",
    helperText: "Some Helper text",
  },
};

export const SearchBCTextField: Story = {
  args: {
    name: "SearchField",
    placeholder: "Search table",
    sx: {
      width: "17.5rem",
      height: "2.5rem",
      "& .MuiInputBase-input.MuiOutlinedInput-input": {
        padding: "0.5rem 1rem 0.5rem 0rem",
      },
      "& .MuiOutlinedInput-root": {
        borderRadius: "90px",
        paddingLeft: ".75rem",
        gap: "0.4rem",
        "& fieldset": {
          borderRadius: "90px",
          border: "0.0625rem solid #929496",
        },
      },
      "& .MuiSvgIcon-root": {
        height: "1.3125rem",
        width: "1.3125rem",
        color: "#323334",
      },
    },
    slotProps: {
      input: {
        placeholder: "Search table",
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      },
    },
  },
};

export const TextInputFieldWithTextLabel: Story = {
  args: {
    name: "TextField",
    instructionText: "Some instruction text",
    helperText: "Some Helper text",
  },
};
export const TextInputFieldWithInstructionText: Story = {
  args: {
    name: "TextField",
    instructionText: "Some instruction text",
  },
};
export const TextInputFieldWithHelperText: Story = {
  args: {
    name: "TextField",
    helperText: "Some helper text",
  },
};
export const TextInputFieldWithErrorMessage: Story = {
  args: {
    name: "TextField",
    instructionText: "Some instruction Text",
    helperText: "Some helper text",
    errorMessage: "This is error message",
  },
};
