import { ReactNode } from "react";
import { BCBasicCardProps } from "@components/BCBasicCard";

export type StepStatus = "in-progress" | "rejected" | "completed";

export interface Step {
  id: string | number;
  title: string;
  date: string;
  content: ReactNode;
  status: StepStatus;
}

export interface BCVerticalMultiStepperProps {
  /**
   * Main title of the stepper card
   */
  title: string;

  /**
   * Array of steps to display
   */
  steps: Step[];

  /**
   * Custom data-testid for testing
   */
  dataTestId?: string;

  /**
   * Additional props to pass to BCBasicCard
   */
  cardProps?: Omit<BCBasicCardProps, "children" | "dataTestId">;
}
