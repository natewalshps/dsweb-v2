import { BCVerticalMultiStepper } from "@components/BCVerticalMultiStepper";
import { BCTypography } from "@components/BCTypography";
import type { Step } from "../types/BCVerticalMultiStepperProps";

export const BCVerticalMultiStepperRejectedExample = () => {
  const steps: Step[] = [
    {
      id: 1,
      title: "Claim Submitted",
      date: "Feb 1, 2026",
      content: (
        <BCTypography variant="body2">
          Your claim has been received and is being processed.
        </BCTypography>
      ),
      status: "in-progress",
    },
    {
      id: 2,
      title: "Under Review",
      date: "Feb 3, 2026",
      content: (
        <BCTypography variant="body2">
          Our medical team is reviewing your claim documentation.
        </BCTypography>
      ),
      status: "in-progress",
    },
    {
      id: 3,
      title: "Claim Rejected",
      date: "Feb 5, 2026",
      content: (
        <BCTypography variant="body2">
          Your claim was rejected due to missing documentation. Please submit additional information
          and resubmit.
        </BCTypography>
      ),
      status: "rejected",
    },
  ];

  return (
    <BCVerticalMultiStepper
      title="Claim Processing Timeline"
      steps={steps}
      dataTestId="rejected-stepper"
    />
  );
};
