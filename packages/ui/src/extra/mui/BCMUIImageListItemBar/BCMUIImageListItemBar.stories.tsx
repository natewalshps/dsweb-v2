import type { Meta, StoryObj } from "@storybook/react-vite";
import InfoIcon from "@mui/icons-material/Info";

import { BCMUIImageListItem } from "../BCMUIImageListItem/BCMUIImageListItem";
import { BCMUIImageList } from "../BCMUIImageList/BCMUIImageList";
import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";

import { BCMUIImageListItemBar } from "./BCMUIImageListItemBar";

const meta: Meta<typeof BCMUIImageListItemBar> = {
  tags: ["autodocs"],
  title: "Material UI/ImageListItemBar",
  component: BCMUIImageListItemBar,
};

export default meta;
type Story = StoryObj<typeof BCMUIImageListItemBar>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-image-list/#image-list-with-title-bars">found here.</a>
 */
export const Playground: Story = {
  args: {
    title: "ItemBar Title",
    subtitle: "ItemBar SubTitle",
    position: "bottom",
    actionIcon: [
      <BCMUIIconButton
        key="info-button"
        sx={{ color: "rgba(255, 255, 255, 0.54)" }}
        aria-label="info about ItemBar Title"
      >
        <InfoIcon />
      </BCMUIIconButton>,
    ],
  },
  render: function render(args) {
    return (
      <BCMUIImageList>
        <BCMUIImageListItem>
          <img
            src="https://mui.com/static/images/image-list/breakfast.jpg"
            alt="Breakfast"
            loading="lazy"
          />
          <BCMUIImageListItemBar {...args} />
        </BCMUIImageListItem>
      </BCMUIImageList>
    );
  },
};
