import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUISnackbarContent } from "./BCMUISnackbarContent";

const meta: Meta<typeof BCMUISnackbarContent> = {
  tags: ["autodocs"],
  title: "Material UI/SnackbarContent",
  component: BCMUISnackbarContent,
  parameters: {
    controls: {
      exclude: ["action"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUISnackbarContent>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-snackbar/#message-length">found here.</a>
 */
export const Playground: Story = {
  args: {
    message: "This is our SnackbarContent",
    action: (
      <BCMUIButton color="secondary" size="small">
        Action button
      </BCMUIButton>
    ),
  },
};
