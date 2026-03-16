import { BCVerticalMultiStepper } from "@components/BCVerticalMultiStepper";
import { BCTypography } from "@components/BCTypography";
import { BCLink } from "@components/BCLink";
import type { Step } from "../types/BCVerticalMultiStepperProps";

export const BCVerticalMultiStepperMixedExample = () => {
  const steps: Step[] = [
    {
      id: 1,
      title: "Order Placed",
      date: "Feb 10, 2026",
      content: (
        <BCTypography variant="body2">
          Your prescription order #12345 has been received.
        </BCTypography>
      ),
      status: "in-progress",
    },
    {
      id: 2,
      title: "Payment Declined",
      date: "Feb 11, 2026",
      content: (
        <BCTypography variant="body2">
          Payment method was declined. Please{" "}
          <BCLink href="#" underline="always">
            update your payment information
          </BCLink>
          .
        </BCTypography>
      ),
      status: "rejected",
    },
    {
      id: 3,
      title: "Payment Processed",
      date: "Feb 12, 2026",
      content: (
        <BCTypography variant="body2">
          Payment successfully processed. Order is being prepared.
        </BCTypography>
      ),
      status: "in-progress",
    },
    {
      id: 4,
      title: "Shipped",
      date: "Feb 13, 2026",
      content: (
        <BCTypography variant="body2">
          Your order has been shipped. Tracking number: 1Z999AA10123456784
        </BCTypography>
      ),
      status: "completed",
    },
  ];

  return (
    <BCVerticalMultiStepper
      title="Order History"
      steps={steps}
      dataTestId="mixed-stepper"
      cardProps={{
        borderStyle: "raised",
        cardColor: "highlight",
      }}
    />
  );
};
