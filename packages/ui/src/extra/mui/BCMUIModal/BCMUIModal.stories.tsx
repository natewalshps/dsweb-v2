import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIModal } from "./BCMUIModal";

const meta: Meta<typeof BCMUIModal> = {
  tags: ["autodocs"],
  title: "Material UI/Modal",
  component: BCMUIModal,
};

export default meta;
type Story = StoryObj<typeof BCMUIModal>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-modal/">found here.</a>
 */
const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export const Playground: Story = {
  args: {
    open: false,
  },
  render: function render(args) {
    const [, updateArgs] = useArgs();

    // Define modal content locally instead of in args to avoid Symbol conversion issues
    const modalContent = (
      <BCMUIBox sx={style}>
        <BCMUITypography id="modal-modal-title" variant="h6" component="h2">
          Text in a modal
        </BCMUITypography>
        <BCMUITypography id="modal-modal-description" sx={{ mt: 2 }}>
          Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
        </BCMUITypography>
      </BCMUIBox>
    );

    return (
      <div>
        <BCMUIButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open modal
        </BCMUIButton>
        <BCMUIModal
          {...args}
          onClose={() => {
            updateArgs({ open: false });
          }}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          {modalContent}
        </BCMUIModal>
      </div>
    );
  },
};
