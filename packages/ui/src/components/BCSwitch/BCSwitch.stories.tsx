import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCSwitch } from "./index";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const meta = {
  title: "Components/BCSwitch",
  component: BCSwitch,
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
} satisfies Meta<typeof BCSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SwitchMediumSize: Story = {
  args: {
    enableLabel: true,
    defaultChecked: false,
    checkedLabel: "Yes",
    uncheckedLabel: "No",
    sx: {
      width: "3rem",
      height: "1.5rem",
      borderRadius: "12px",
      margin: 1,
      "&:hover .MuiSwitch-track": {
        backgroundColor: "#4B4D4F",
      },
      "& .MuiSwitch-switchBase": {
        marginTop: "2px",
        width: "1.25rem",
        height: "1.25rem",
        marginLeft: "2px",
        backgroundColor: "transparent",
        "&.Mui-checked": {
          paddingLeft: "1rem",
          transform: "translateX(1rem)",
          "& + .MuiSwitch-track": {
            backgroundColor: "#0C55B8",
            opacity: 1,
            border: 0,
          },
          "&.Mui-disabled + .MuiSwitch-track": {
            opacity: 0.5,
          },
          "&:hover + .MuiSwitch-track": {
            backgroundColor: "#002677",
          },
        },
        "&.Mui-disabled .MuiSwitch-thumb": {
          color: "#6D6F70",
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: 0.7,
        },
      },
      "& .MuiSwitch-track": {
        width: "3rem",
        height: "1.5rem",
        borderRadius: "12px",
        border: 0,
        backgroundColor: "#6D6F70",
        opacity: 1,
      },
    },
    icon: (
      <CloseIcon
        sx={{
          color: "#6D6F70",
          width: "1.25rem",
          height: "1.25rem",
          backgroundColor: "#FFFFFF",
          borderRadius: "50px",
          opacity: 1,
        }}
      />
    ),
    checkedIcon: (
      <CheckIcon
        sx={{
          color: "#0C55B8",
          width: "0.688rem",
          height: "0.5rem",
          backgroundColor: "#FFFFFF",
          borderRadius: "50px",
          opacity: 1,
        }}
      />
    ),
    labelStyling: {
      width: "1.438rem",
      height: "1.25rem",
      color: "#4B4D4F",
      fontSize: "1rem",
    },
    switchBoxStyling: {
      display: "inline-flex",
      flexDirection: "row",
      alignItems: "center",
      width: "4.938rem",
      height: "1.5rem",
    },
  },
};
export const SwitchSmallSize: Story = {
  args: {
    enableLabel: true,
    defaultChecked: false,
    checkedLabel: "Yes",
    uncheckedLabel: "No",
    sx: {
      width: "2.25rem",
      height: "1.125rem",
      borderRadius: "12px",
      margin: 1,
      "&:hover .MuiSwitch-track": {
        backgroundColor: "#4B4D4F",
      },
      "& .MuiSwitch-switchBase": {
        marginTop: "0.125rem",
        width: "0.875rem",
        height: "0.875rem",
        marginLeft: "0.125rem",
        backgroundColor: "transparent",
        "&.Mui-checked": {
          paddingLeft: "0.188rem",
          " >.MuiSvgIcon-root": {
            width: "0.875rem",
            height: "0.875rem",
          },
          "& + .MuiSwitch-track": {
            backgroundColor: "#0C55B8",
            opacity: 1,
            border: 0,
          },
          "&.Mui-disabled + .MuiSwitch-track": {
            opacity: 0.5,
          },
          "&:hover + .MuiSwitch-track": {
            backgroundColor: "#002677",
          },
        },
        "&.Mui-disabled .MuiSwitch-thumb": {
          color: "#6D6F70",
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: 0.7,
        },
      },
      "& .MuiSwitch-track": {
        width: "2.25rem",
        height: "1.125rem",
        borderRadius: "12px",
        border: 0,
        backgroundColor: "#6D6F70",
        opacity: 1,
      },
    },
    icon: (
      <CloseIcon
        sx={{
          color: "#6D6F70",
          width: "0.875rem",
          height: "0.875rem",
          backgroundColor: "#FFFFFF",
          borderRadius: "50px",
          opacity: 1,
        }}
      />
    ),
    checkedIcon: (
      <CheckIcon
        sx={{
          color: "#0C55B8",
          fontsize: "0.625rem",
          width: "0.688rem",
          height: "0.5rem",
          backgroundColor: "#FFFFFF",
          borderRadius: "50px",
          opacity: 1,
        }}
      />
    ),
    labelStyling: {
      width: "1.438rem",
      height: "1.25rem",
      color: "#4B4D4F",
      fontSize: "0.875rem",
    },
    switchBoxStyling: {
      display: "inline-flex",
      flexDirection: "row",
      alignItems: "center",
      width: "4.938rem",
      height: "1.5rem",
    },
  },
};
