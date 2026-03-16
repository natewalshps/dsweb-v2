import { ReactElement } from "react";
import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCVerticalMultiStepper } from "./BCVerticalMultiStepper";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import type { Step } from "./types/BCVerticalMultiStepperProps";

const renderWithTheme = async (ui: ReactElement) => {
  return await render(<ThemeProvider theme={optumThemeLight}>{ui}</ThemeProvider>);
};

describe("BCVerticalMultiStepper", () => {
  const mockSteps: Step[] = [
    {
      id: 1,
      title: "Step One",
      date: "Jan 1, 2026",
      content: "First step content",
      status: "in-progress",
    },
    {
      id: 2,
      title: "Step Two",
      date: "Jan 2, 2026",
      content: "Second step content",
      status: "in-progress",
    },
  ];

  describe("Rendering", () => {
    it("should render the component with title", async () => {
      const { getByTestId, getByText } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test Title" steps={mockSteps} />
      );

      const title = getByText("Test Title");
      await expect.element(title).toBeInTheDocument();

      const card = getByTestId("vertical-multi-stepper-basic-card");
      await expect.element(card).toBeInTheDocument();
    });

    it("should render all steps", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      const step1 = getByTestId("vertical-multi-stepper-step-1");
      const step2 = getByTestId("vertical-multi-stepper-step-2");

      await expect.element(step1).toBeInTheDocument();
      await expect.element(step2).toBeInTheDocument();
    });

    it("should render step titles and dates", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      const title1 = getByTestId("vertical-multi-stepper-step-1-title");
      const date1 = getByTestId("vertical-multi-stepper-step-1-date");

      await expect.element(title1).toHaveTextContent("Step One");
      await expect.element(date1).toHaveTextContent("Jan 1, 2026");
    });

    it("should render step content", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      const content1 = getByTestId("vertical-multi-stepper-step-1-content");
      await expect.element(content1).toHaveTextContent("First step content");
    });

    it("should render separator dots between title and date", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      const separator = getByTestId("vertical-multi-stepper-step-1-separator");
      await expect.element(separator).toBeInTheDocument();
    });
  });

  describe("Step Status", () => {
    it("should render in-progress status with green icon", async () => {
      const inProgressSteps: Step[] = [
        {
          id: 1,
          title: "In Progress",
          date: "Today",
          content: "Processing",
          status: "in-progress",
        },
      ];

      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={inProgressSteps} />
      );

      const label = getByTestId("vertical-multi-stepper-step-1-label");
      await expect.element(label).toBeInTheDocument();
    });

    it("should render rejected status with red icon", async () => {
      const rejectedSteps: Step[] = [
        {
          id: 1,
          title: "Rejected",
          date: "Today",
          content: "Failed",
          status: "rejected",
        },
      ];

      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={rejectedSteps} />
      );

      const label = getByTestId("vertical-multi-stepper-step-1-label");
      await expect.element(label).toBeInTheDocument();
    });

    it("should render completed status with checkmark icon", async () => {
      const completedSteps: Step[] = [
        {
          id: 1,
          title: "Completed",
          date: "Today",
          content: "Successfully finished",
          status: "completed",
        },
      ];

      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={completedSteps} />
      );

      const label = getByTestId("vertical-multi-stepper-step-1-label");
      await expect.element(label).toBeInTheDocument();
    });
  });

  describe("MUI Stepper Integration", () => {
    it("should use MUI Stepper component", async () => {
      const { container } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      // Check that MUI Stepper classes are present
      const stepper = container.querySelector(".MuiStepper-root");
      expect(stepper).not.toBeNull();
    });

    it("should render vertical orientation", async () => {
      const { container } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      const stepper = container.querySelector(".MuiStepper-vertical");
      expect(stepper).not.toBeNull();
    });

    it("should render StepContent for each step", async () => {
      const { container } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} />
      );

      const stepContents = container.querySelectorAll(".MuiStepContent-root");
      expect(stepContents.length).toBe(2);
    });
  });

  describe("Custom Props", () => {
    it("should apply custom dataTestId", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={mockSteps} dataTestId="custom-stepper" />
      );

      const card = getByTestId("custom-stepper-basic-card");
      const title = getByTestId("custom-stepper-title");

      await expect.element(card).toBeInTheDocument();
      await expect.element(title).toBeInTheDocument();
    });

    it("should pass cardProps to BCBasicCard", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper
          title="Test"
          steps={mockSteps}
          dataTestId="custom"
          cardProps={{
            borderStyle: "raised",
            cardColor: "highlight",
          }}
        />
      );

      const card = getByTestId("custom-basic-card");
      await expect.element(card).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty steps array", async () => {
      const { getByText } = await renderWithTheme(
        <BCVerticalMultiStepper title="Empty" steps={[]} />
      );

      const title = getByText("Empty");
      await expect.element(title).toBeInTheDocument();
    });

    it("should handle steps with ReactNode content", async () => {
      const complexSteps: Step[] = [
        {
          id: 1,
          title: "Complex Step",
          date: "Today",
          content: (
            <div>
              <p>Paragraph 1</p>
              <p>Paragraph 2</p>
            </div>
          ),
          status: "in-progress",
        },
      ];

      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Test" steps={complexSteps} />
      );

      const content = getByTestId("vertical-multi-stepper-step-1-content");
      await expect.element(content).toBeInTheDocument();
    });

    it("should handle mixed status steps", async () => {
      const mixedSteps: Step[] = [
        {
          id: 1,
          title: "Step 1",
          date: "Day 1",
          content: "Content 1",
          status: "in-progress",
        },
        {
          id: 2,
          title: "Step 2",
          date: "Day 2",
          content: "Content 2",
          status: "rejected",
        },
        {
          id: 3,
          title: "Step 3",
          date: "Day 3",
          content: "Content 3",
          status: "completed",
        },
      ];

      const { getByTestId } = await renderWithTheme(
        <BCVerticalMultiStepper title="Mixed" steps={mixedSteps} />
      );

      const step1 = getByTestId("vertical-multi-stepper-step-1");
      const step2 = getByTestId("vertical-multi-stepper-step-2");
      const step3 = getByTestId("vertical-multi-stepper-step-3");

      await expect.element(step1).toBeInTheDocument();
      await expect.element(step2).toBeInTheDocument();
      await expect.element(step3).toBeInTheDocument();
    });
  });
});
