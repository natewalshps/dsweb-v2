import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCDatePicker } from "./index";

const meta = {
  title: "Components/BCDatePicker",
  component: BCDatePicker,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "The DatePicker label displayed on the DatePicker field",
    },
  },
  // Note: Theme variant and mode can be controlled via the toolbar
  // Individual color customization is in implementation phase
} satisfies Meta<typeof BCDatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default button state with standard label
 */
export const DefaultDatePicker: Story = {
  args: {
    label: "",
    isIconCalender: true,
    disablePast: false,
    format: "MM/DD/YYYY",
    customHelperText: "Enter valid date",
  },
};

/**
 * Custom button state with standard label
 */
export const CustomDatePicker: Story = {
  args: {
    label: "",
    isIconCalender: true,
    disablePast: false,
    format: "MM/DD/YYYY",
    customHelperText: "Enter valid date",
    slotProps: {
      textField: {
        sx: {
          width: "11.2rem",
          height: "2.5rem",
          ".MuiIconButton-root": {
            margin: 0,
            marginLeft: -1,
            backgroundColor: "#3D3C38",
            borderRadius: "0px",
            borderTopRightRadius: "8px",
            borderBottomRightRadius: "8px",
            "&:hover": {
              backgroundColor: "#3D3C38",
            },
            "& .MuiSvgIcon-root": {
              color: "#FFFFFF",
            },
          },
          "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3D3C38",
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#3D3C38",
          },
          "& .MuiPickersOutlinedInput-root": {
            padding: "0px",
            borderRadius: "8px",
            border: "1px solid #3D3C38",
            "& .Mui-focused": {
              borderColor: "#3D3C38",
            },
          },
          "& .MuiPickersSectionList-root": {
            color: "#3D3C38",
            padding: "8.5px 10px",
          },
          "& .MuiFormHelperText-root.Mui-error": {
            color: "#C40000", // Specific MUI red
          },
          // Targets the Border color when in error state
          "& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#C40000",
          },
        },
      },
      actionBar: {
        actions: ["clear", "cancel"],
        sx: {
          "& .MuiButton-root": {
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.875rem",
            height: "2.1rem",
            backgroundColor: "#FFFFFF",
            color: "#3D3C38",
            padding: "7px 16px",
            borderRadius: "90px",
            border: "1px solid #3D3C38",
            "&:hover": {
              backgroundColor: "#3D3C38",
              color: "#FFFFFF",
            },
          },
        },
      },
      day: {
        sx: {
          "&.MuiPickersDay-root": {
            "&:hover": {
              backgroundColor: "#F8F3E7", // Hover state for selected date
              color: "#3D3C38", // Hover state text color
            },
          },
          "&.MuiPickersDay-root.Mui-selected": {
            backgroundColor: "#232220", // Your desired background color
            color: "#FFFFFF", // Ensure text remains readable
            "&:hover": {
              backgroundColor: "#F8F3E7", // Hover state for selected date
              color: "#3D3C38", // Hover state text color
              border: "1px solid #3D3C38", // Hover state border
            },
          },
          "&.MuiPickersDay-today": {
            backgroundColor: "#F8F3E7", // Your desired background color
            color: "#3D3C38", // Ensure text remains readable
          },
        },
      },
      desktopPaper: {
        sx: {
          "& .MuiDateCalendar-root": {
            maxHeight: "22.25rem",
            height: "18.75rem",
          },
          backgroundColor: "#FFFFFF",
          "& .MuiDayCalendar-slideTransition": {
            minHeight: "12.5rem", // Default is usually around 200px-240px
          },
        },
      },
    },
  },
};
