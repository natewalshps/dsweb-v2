import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCTextField } from "./index";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

// Import example code as raw strings
import BCTextFieldExampleCode from "./examples/BCTextField.example.tsx?raw";
import BCTextFieldSearchExampleCode from "./examples/BCTextFieldSearch.example.tsx?raw";

const meta = {
  title: "Components/BCTextField",
  component: BCTextField,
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
  },
} satisfies Meta<typeof BCTextField>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default text field with standard label
 */
export const DefaultBCTextField: Story = {
  args: {
    label: "",
    type: "text",
  },
  parameters: {
    docs: {
      source: {
        code: BCTextFieldExampleCode,
      },
    },
  },
};

/**
 * Search text field variant
 */
export const SearchBCTextField: Story = {
  args: {
    label: "",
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
  parameters: {
    docs: {
      source: {
        code: BCTextFieldSearchExampleCode,
      },
    },
  },
};
