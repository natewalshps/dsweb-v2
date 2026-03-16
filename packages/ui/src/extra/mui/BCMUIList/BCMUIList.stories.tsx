import type { Meta, StoryObj } from "@storybook/react-vite";
import InboxIcon from "@mui/icons-material/Inbox";
import DraftsIcon from "@mui/icons-material/Drafts";

import { BCMUIListItem } from "../BCMUIListItem/BCMUIListItem";
import { BCMUIListItemIcon } from "../BCMUIListItem/BCMUIListItemIcon/BCMUIListItemIcon";
import { BCMUIListItemText } from "../BCMUIListItem/BCMUIListItemText/BCMUIListItemText";
import { BCMUIListItemButton } from "../BCMUIListItem/BCMUIListItemButton/BCMUIListItemButton";

import { BCMUIList } from "./BCMUIList";

const meta: Meta<typeof BCMUIList> = {
  tags: ["autodocs"],
  title: "Material UI/List",
  component: BCMUIList,
};

export default meta;
type Story = StoryObj<typeof BCMUIList>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-list/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIListItem key="inbox" disablePadding>
        <BCMUIListItemButton>
          <BCMUIListItemIcon>
            <InboxIcon />
          </BCMUIListItemIcon>
          <BCMUIListItemText primary="Inbox" />
        </BCMUIListItemButton>
      </BCMUIListItem>,
      <BCMUIListItem key="drafts" disablePadding>
        <BCMUIListItemButton>
          <BCMUIListItemIcon>
            <DraftsIcon />
          </BCMUIListItemIcon>
          <BCMUIListItemText primary="Drafts" />
        </BCMUIListItemButton>
      </BCMUIListItem>,
    ],
  },
};
