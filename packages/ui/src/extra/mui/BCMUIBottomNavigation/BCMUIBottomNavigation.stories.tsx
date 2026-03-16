import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import RestoreIcon from "@mui/icons-material/Restore";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import { BCMUIBottomNavigationAction } from "../BCMUIBottomNavigationAction/BCMUIBottomNavigationAction";

import { BCMUIBottomNavigation } from "./BCMUIBottomNavigation";
import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

const meta: Meta<typeof BCMUIBottomNavigation> = {
  tags: ["autodocs"],
  title: "Material UI/BottomNavigation",
  component: BCMUIBottomNavigation,
};

export default meta;
type Story = StoryObj<typeof BCMUIBottomNavigation>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-bottom-navigation/">found here.</a>
 */
export const Playground: Story = {
  render: function Render(args) {
    const [value, setValue] = React.useState(0);

    return (
      <BCMUIBox sx={{ width: 500 }}>
        <BCMUIBottomNavigation
          {...args}
          showLabels
          value={value}
          onChange={(event, newValue: number) => {
            setValue(newValue);
          }}
        >
          <BCMUIBottomNavigationAction label="Recents" icon={<RestoreIcon />} />
          <BCMUIBottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
          <BCMUIBottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
        </BCMUIBottomNavigation>
      </BCMUIBox>
    );
  },
};
