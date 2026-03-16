import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIDialogTitle } from "./BCMUIDialogTitle/BCMUIDialogTitle";
import { BCMUIDialog } from "./BCMUIDialog";
import { BCMUIDialogContent } from "./BCMUIDialogContent/BCMUIDialogContent";
import { BCMUIDialogContentText } from "./BCMUIDialogContentText/BCMUIDialogContentText";
import { BCMUIDialogActions } from "./BCMUIDialogActions/BCMUIDialogActions";

const meta: Meta<typeof BCMUIDialog> = {
  tags: ["autodocs"],
  title: "Material UI/Dialog",
  component: BCMUIDialog,
};

export default meta;
type Story = StoryObj<typeof BCMUIDialog>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-dialog/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: function render(args) {
    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => {
      setOpen(true);
    };

    const handleClose = () => {
      setOpen(false);
    };
    return (
      <>
        <BCMUITypography variant="subtitle1" component="div">
          Dialog Example
        </BCMUITypography>
        <br />
        <BCMUIButton variant="outlined" onClick={handleClickOpen}>
          Open simple dialog
        </BCMUIButton>
        <BCMUIDialog {...args} onClose={handleClose} open={open}>
          <BCMUIDialogTitle id="alert-dialog-title">This is a DialogTitle</BCMUIDialogTitle>
          <BCMUIDialogContent>
            <BCMUIDialogContentText id="alert-dialog-description">
              This is our DialogContentText which can hold descriptions or other text inside of the
              dialog. Our DialogActions are below and hold the actions for the dialog.
            </BCMUIDialogContentText>
          </BCMUIDialogContent>
          <BCMUIDialogActions>
            <BCMUIButton
              onClick={() => {
                handleClose();
              }}
            >
              Disagree
            </BCMUIButton>
            <BCMUIButton
              onClick={() => {
                handleClose();
              }}
              autoFocus
            >
              Agree
            </BCMUIButton>
          </BCMUIDialogActions>
        </BCMUIDialog>
      </>
    );
  },
};
