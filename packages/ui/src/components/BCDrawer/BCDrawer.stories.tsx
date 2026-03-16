import type { Meta, StoryObj } from "@storybook/react";
import { BCDrawer, useBCDrawer } from "./index";
import { BCBox } from "@components/BCBox";
import { BCButton } from "@components/BCButton";
import { BCTypography } from "@components/BCTypography";
import { BCTextField } from "@components/BCTextField";
import { BCOverviewCard } from "@components/BCOverviewCard";
import { BCDrawerProps } from "./types/BCDrawerProps";

// Wrapper component to properly use React hooks
const DrawerExample = (args: BCDrawerProps) => {
  const { open, openDrawer, closeDrawer } = useBCDrawer(args.open);

  return (
    <BCBox sx={{ p: 3 }}>
      <BCButton onClick={openDrawer}>Open Drawer</BCButton>
      <BCDrawer {...args} open={open} closeDrawer={closeDrawer}>
        <BCBox>
          <p>This is the drawer content area.</p>
          <p>You can put any content here.</p>
        </BCBox>
      </BCDrawer>
    </BCBox>
  );
};

const meta: Meta<typeof BCDrawer> = {
  title: "Components/BCDrawer",
  component: BCDrawer,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A customizable drawer component with header, title, close button, and flexible content area.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    dataTestId: {
      control: "text",
      description: "Custom data-testid for testing",
    },
    open: {
      control: "boolean",
      description: "Whether the drawer is open",
    },
    title: {
      control: "text",
      description: "The title to display in the drawer header",
    },
    titleAlign: {
      control: "select",
      options: ["left", "center"],
      description: "Title alignment",
    },
    showDivider: {
      control: "boolean",
      description: "Show divider between header and content",
    },
    anchor: {
      control: "select",
      options: ["left", "right", "top", "bottom"],
      description: "The anchor position of the drawer",
    },
    size: {
      control: "select",
      options: ["medium", "large"],
      description: "Predefined drawer sizes: medium (35vw) or large (49vw)",
    },
    width: {
      control: "text",
      description: "Custom width (overrides size prop)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCDrawer>;

/**
 * Default drawer with medium size (30vw in desktop, 100vw in mobile)
 */
export const Medium: Story = {
  args: {
    open: false,
    title: "Medium Drawer",
    anchor: "right",
    size: "medium",
  },
  render: (args) => <DrawerExample {...args} />,
};

/**
 * Large drawer (45vw in desktop, 100vw in mobile)
 */
export const Large: Story = {
  args: {
    open: false,
    title: "Large Drawer",
    anchor: "right",
    size: "large",
  },
  render: (args) => <DrawerExample {...args} />,
};

/**
 * Drawer with custom width
 */
export const CustomWidth: Story = {
  args: {
    open: false,
    title: "Custom Width Drawer",
    anchor: "right",
    width: "600px",
  },
  render: (args) => <DrawerExample {...args} />,
};

/**
 * Drawer positioned on the left side
 */
export const LeftAnchor: Story = {
  args: {
    open: false,
    title: "Left Drawer",
    anchor: "left",
    size: "medium",
  },
  render: (args) => <DrawerExample {...args} />,
};

/**
 * Drawer with rich content including alerts, typography, and form fields
 */
export const WithRichContent: Story = {
  args: {
    open: false,
    title: "User Profile Settings",
    anchor: "right",
    size: "large",
  },
  render: (args) => {
    const RichContentDrawer = () => {
      const { open, openDrawer, closeDrawer } = useBCDrawer(args.open);

      return (
        <BCBox sx={{ p: 3 }}>
          <BCButton onClick={openDrawer}>Open Profile Settings</BCButton>
          <BCDrawer {...args} open={open} closeDrawer={closeDrawer}>
            <BCBox sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <BCOverviewCard
                cardColor="shaded"
                borderStyle="outlined"
                columns={2}
                items={[
                  { label: "User ID", value: "USR-12345" },
                  { label: "Account Type", value: "Premium" },
                  { label: "Member Since", value: "Jan 2023" },
                  { label: "Status", value: "Active" },
                ]}
              />

              <BCTypography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Personal Information
              </BCTypography>

              <BCTextField label="Full Name" placeholder="Enter your full name" fullWidth />

              <BCTextField
                label="Email Address"
                type="email"
                placeholder="user@example.com"
                fullWidth
              />

              <BCTextField
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                fullWidth
              />

              <BCTypography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Preferences
              </BCTypography>

              <BCTextField
                label="Bio"
                multiline
                rows={4}
                placeholder="Tell us about yourself..."
                fullWidth
              />

              <BCBox sx={{ display: "flex", gap: 2, mt: 2 }}>
                <BCButton variant="contained" color="primary" fullWidth>
                  Save Changes
                </BCButton>
                <BCButton variant="outlined" onClick={closeDrawer} fullWidth>
                  Cancel
                </BCButton>
              </BCBox>
            </BCBox>
          </BCDrawer>
        </BCBox>
      );
    };

    return <RichContentDrawer />;
  },
};
