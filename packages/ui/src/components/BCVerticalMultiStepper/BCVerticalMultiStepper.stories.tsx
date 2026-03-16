import type { Meta, StoryObj } from "@storybook/react";
import { BCVerticalMultiStepper } from "./index";
import { BCVerticalMultiStepperDefaultExample } from "./examples/BCVerticalMultiStepperDefault.example";
import { BCVerticalMultiStepperRejectedExample } from "./examples/BCVerticalMultiStepperRejected.example";
import { BCVerticalMultiStepperMixedExample } from "./examples/BCVerticalMultiStepperMixed.example";
import { BCTypography } from "@components/BCTypography";

const meta: Meta<typeof BCVerticalMultiStepper> = {
  title: "Components/BCVerticalMultiStepper",
  component: BCVerticalMultiStepper,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A vertical multi-step progress indicator displayed in a card. Shows the status timeline of a process with support for in-progress, rejected, and completed states.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Main title of the stepper card",
    },
    steps: {
      control: "object",
      description: "Array of steps to display with status indicators",
    },
    dataTestId: {
      control: "text",
      description: "Custom data-testid for testing",
    },
    cardProps: {
      control: "object",
      description: "Additional props to pass to BCBasicCard",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCVerticalMultiStepper>;

/**
 * Default example showing a typical approval process with all steps in progress
 */
export const Default: Story = {
  render: () => <BCVerticalMultiStepperDefaultExample />,
};

/**
 * Example showing a process with a rejected step
 */
export const WithRejectedStep: Story = {
  render: () => <BCVerticalMultiStepperRejectedExample />,
};

/**
 * Example showing mixed statuses including both in-progress and rejected states
 */
export const MixedStatuses: Story = {
  render: () => <BCVerticalMultiStepperMixedExample />,
};

/**
 * Example with only a single step
 */
export const SingleStep: Story = {
  args: {
    title: "Account Verification",
    steps: [
      {
        id: 1,
        title: "Email Verified",
        date: "Today",
        content: (
          <BCTypography variant="body2">
            Your email address has been successfully verified.
          </BCTypography>
        ),
        status: "completed",
      },
    ],
  },
};

/**
 * Example with ongoing process - no completed steps
 */
export const OngoingProcess: Story = {
  args: {
    title: "Application Review",
    steps: [
      {
        id: 1,
        title: "Document Submission",
        date: "Feb 20, 2026",
        content: (
          <BCTypography variant="body2">
            All required documents have been received and are under review.
          </BCTypography>
        ),
        status: "in-progress",
      },
      {
        id: 2,
        title: "Initial Assessment",
        date: "Feb 22, 2026",
        content: (
          <BCTypography variant="body2">
            Your application is currently being assessed by our team.
          </BCTypography>
        ),
        status: "in-progress",
      },
      {
        id: 3,
        title: "Final Review",
        date: "Feb 24, 2026",
        content: (
          <BCTypography variant="body2">
            Application is in the final review stage. Decision pending.
          </BCTypography>
        ),
        status: "in-progress",
      },
    ],
  },
};

/**
 * Example with custom card styling
 */
export const CustomCardStyle: Story = {
  args: {
    title: "Shipment Tracking",
    steps: [
      {
        id: 1,
        title: "Order Confirmed",
        date: "Feb 20, 2026",
        content: (
          <BCTypography variant="body2">
            Your order has been confirmed and is being prepared.
          </BCTypography>
        ),
        status: "in-progress",
      },
      {
        id: 2,
        title: "In Transit",
        date: "Feb 21, 2026",
        content: (
          <BCTypography variant="body2">
            Package is on its way to your delivery address.
          </BCTypography>
        ),
        status: "completed",
      },
    ],
    cardProps: {
      borderStyle: "raised",
      cardColor: "shaded",
    },
  },
};
