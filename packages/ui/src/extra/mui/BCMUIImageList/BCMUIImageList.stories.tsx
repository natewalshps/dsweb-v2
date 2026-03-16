import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIImageListItem } from "../BCMUIImageListItem/BCMUIImageListItem";

import { BCMUIImageList } from "./BCMUIImageList";

const meta: Meta<typeof BCMUIImageList> = {
  tags: ["autodocs"],
  title: "Material UI/ImageList",
  component: BCMUIImageList,
};

const itemData = [
  {
    img: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e",
    title: "Breakfast",
  },
  {
    img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
    title: "Burger",
  },
  {
    img: "https://images.unsplash.com/photo-1522770179533-24471fcdba45",
    title: "Camera",
  },
  {
    img: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c",
    title: "Coffee",
  },
  {
    img: "https://images.unsplash.com/photo-1533827432537-70133748f5c8",
    title: "Hats",
  },
  {
    img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62",
    title: "Honey",
  },
  {
    img: "https://images.unsplash.com/photo-1516802273409-68526ee1bdd6",
    title: "Basketball",
  },
  {
    img: "https://images.unsplash.com/photo-1518756131217-31eb79b20e8f",
    title: "Fern",
  },
  {
    img: "https://images.unsplash.com/photo-1597645587822-e99fa5d45d25",
    title: "Mushrooms",
  },
];

export default meta;
type Story = StoryObj<typeof BCMUIImageList>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-image-list/">found here.</a>
 */
export const Playground: Story = {
  args: {
    cols: 3,
    rowHeight: 164,
    sx: { width: 500, height: 450 },
    gap: 4,
    variant: "standard",
  },
  render: function render(args) {
    return (
      <BCMUIImageList {...args}>
        {itemData.map((item) => (
          <BCMUIImageListItem key={item.img}>
            <img
              srcSet={`${item.img}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.img}?w=164&h=164&fit=crop&auto=format`}
              alt={item.title}
              loading="lazy"
            />
          </BCMUIImageListItem>
        ))}
      </BCMUIImageList>
    );
  },
};
