import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUICardActions } from "../BCMUICardActions/BCMUICardActions";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUICardContent } from "../BCMUICardContent/BCMUICardContent";

import { BCMUICard } from "./BCMUICard";

const meta: Meta<typeof BCMUICard> = {
  tags: ["autodocs"],
  title: "Material UI/Card",
  component: BCMUICard,
};

export default meta;
type Story = StoryObj<typeof BCMUICard>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-card/">found here.</a>
 */
export const Playground: Story = {
  args: {
    sx: { minWidth: 275 },
    children: [
      <BCMUICardContent key="content">
        <BCMUITypography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          Word of the Day
        </BCMUITypography>
        <BCMUITypography variant="h5" component="div">
          be&bull;nev&bull;o&bull;lent
        </BCMUITypography>
        <BCMUITypography sx={{ mb: 1.5 }} color="text.secondary">
          adjective
        </BCMUITypography>
        <BCMUITypography variant="body2">
          well meaning and kindly.
          <br />
          &quot;a benevolent smile&quot;
        </BCMUITypography>
      </BCMUICardContent>,
      <BCMUICardActions key="actions">
        <BCMUIButton size="small">Learn More</BCMUIButton>
      </BCMUICardActions>,
    ],
  },
};
