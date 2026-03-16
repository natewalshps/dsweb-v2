import { BCVerticalMultiStepper } from "@components/BCVerticalMultiStepper";
import { BCTypography } from "@components/BCTypography";
import type { Step } from "../types/BCVerticalMultiStepperProps";

export const BCVerticalMultiStepperDefaultExample = () => {
  const steps: Step[] = [
    {
      id: 1,
      title: "Prior Authorization Submitted",
      date: "Jan 15, 2026",
      content: (
        <BCTypography variant="body2">
          Your prior authorization request has been submitted and is under review.
        </BCTypography>
      ),
      status: "in-progress",
    },
    {
      id: 2,
      title: "Additional Information Required",
      date: "Jan 16, 2026",
      content: (
        <BCTypography variant="body2">
          We need additional medical records to process your request.
        </BCTypography>
      ),
      status: "in-progress",
    },
    {
      id: 3,
      title: "Request Approved",
      date: "Jan 18, 2026",
      content: (
        <BCTypography variant="body2">
          Your prior authorization has been approved for 90 days.
        </BCTypography>
      ),
      status: "completed",
    },
  ];

  return (
    <BCVerticalMultiStepper
      title="Prior Authorization Status"
      steps={steps}
      dataTestId="example-stepper"
    />
  );
};
