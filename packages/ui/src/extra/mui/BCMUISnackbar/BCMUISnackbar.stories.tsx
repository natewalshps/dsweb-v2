import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import CloseIcon from "@mui/icons-material/Close";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";

import { BCMUISnackbar } from "./BCMUISnackbar";

const meta: Meta<typeof BCMUISnackbar> = {
  tags: ["autodocs"],
  title: "Material UI/Snackbar",
  component: BCMUISnackbar,
  parameters: {
    controls: {
      exclude: ["action"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUISnackbar>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-snackbar/">found here.</a>
 */
export const Playground: Story = {
  args: {
    open: false,
    autoHideDuration: 6000,
    message: "Note archived",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
    action: (
      <>
        <BCMUIButton color="secondary" size="small">
          UNDO
        </BCMUIButton>
        <BCMUIIconButton size="small" aria-label="close" color="inherit">
          <CloseIcon fontSize="small" />
        </BCMUIIconButton>
      </>
    ),
  },
  render: function render(args) {
    const [{ action, open }, updateArgs] = useArgs();
    return (
      <>
        <BCMUIButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open simple snackbar
        </BCMUIButton>
        <BCMUISnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
          action={action}
        />
      </>
    );
  },
};
