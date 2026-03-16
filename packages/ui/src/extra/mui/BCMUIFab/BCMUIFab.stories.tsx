import type { Meta, StoryObj } from "@storybook/react-vite";
import AddIcon from "@mui/icons-material/Add";

import { BCMUIFab } from "./BCMUIFab";

const meta: Meta<typeof BCMUIFab> = {
  tags: ["autodocs"],
  title: "Material UI/Fab (Floating Action Button)",
  component: BCMUIFab,
};

export default meta;
type Story = StoryObj<typeof BCMUIFab>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-floating-action-button/">found here.</a>
 */
export const Playground: Story = {
  args: {
    color: "primary",
    variant: "circular",
    size: "medium",
    children: [<AddIcon key="add-icon" />],
  },
};
