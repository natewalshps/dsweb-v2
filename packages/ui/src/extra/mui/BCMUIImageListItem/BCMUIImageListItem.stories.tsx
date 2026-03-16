import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIImageList } from "../BCMUIImageList/BCMUIImageList";

import { BCMUIImageListItem } from "./BCMUIImageListItem";

const meta: Meta<typeof BCMUIImageListItem> = {
  tags: ["autodocs"],
  title: "Material UI/ImageListItem",
  component: BCMUIImageListItem,
  parameters: {
    controls: {
      exclude: ["children"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIImageListItem>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/image-list-item/">found here.</a>
 */
export const Playground: Story = {
  args: {
    cols: 1,
    rows: 1,
    children: (
      <img
        src="https://mui.com/static/images/image-list/breakfast.jpg"
        alt="Breakfast"
        loading="lazy"
      />
    ),
  },
  render: function render(args) {
    return (
      <BCMUIImageList>
        <BCMUIImageListItem {...args}>{args.children}</BCMUIImageListItem>
      </BCMUIImageList>
    );
  },
};
