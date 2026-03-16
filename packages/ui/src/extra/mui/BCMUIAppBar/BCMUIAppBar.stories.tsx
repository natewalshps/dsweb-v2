import type { Meta, StoryObj } from "@storybook/react-vite";
import MenuIcon from "@mui/icons-material/Menu";

import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";
import { BCMUIToolbar } from "../BCMUIToolbar/BCMUIToolbar";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIAppBar } from "./BCMUIAppBar";

const meta: Meta<typeof BCMUIAppBar> = {
  tags: ["autodocs"],
  title: "Material UI/AppBar",
  component: BCMUIAppBar,
};

export default meta;
type Story = StoryObj<typeof BCMUIAppBar>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-app-bar/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIToolbar key="1">
        <BCMUIIconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
          <MenuIcon />
        </BCMUIIconButton>
        <BCMUITypography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          App Bar Title
        </BCMUITypography>
        <BCMUIButton color="inherit">Login</BCMUIButton>
      </BCMUIToolbar>,
    ],
  },
};
