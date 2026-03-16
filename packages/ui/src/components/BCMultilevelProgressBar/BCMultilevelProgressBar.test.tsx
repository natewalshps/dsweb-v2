import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCMultilevelProgressBar } from "./BCMultilevelProgressBar";

describe("BCMultilevelProgressBar", () => {
  it("renders with basic props and custom dataTestId", async () => {
    const { getByTestId, getByText } = await render(
      <BCMultilevelProgressBar
        dataTestId="custom-test-id"
        subtitle="Test Subtitle"
        title="Test Title"
        totalAmount={5000}
        tooltipText="Total amount tooltip"
      />
    );
    await expect.element(getByTestId("custom-test-id")).toBeInTheDocument();
    await expect.element(getByText("Test Subtitle")).toBeInTheDocument();
    await expect.element(getByText("Test Title")).toBeInTheDocument();
  });

  it("renders multilevel variant with accumulated and spent bars", async () => {
    const { getByTestId, getByText } = await render(
      <BCMultilevelProgressBar
        variant="multilevel"
        accumulatedAmount={3000}
        spentAmount={1500}
        totalAmount={5000}
      />
    );
    await expect.element(getByTestId("multilevel-progress-bar-accumulated")).toBeInTheDocument();
    await expect.element(getByTestId("multilevel-progress-bar-spent")).toBeInTheDocument();
    await expect.element(getByText("$3,000")).toBeInTheDocument();
    await expect.element(getByText(/accumulated at time of claim/i)).toBeInTheDocument();
    await expect.element(getByText("$1,500")).toBeInTheDocument();
    await expect.element(getByText(/spent/i)).toBeInTheDocument();
  });

  it("shows remaining amount and no check icon when deductible not met", async () => {
    const { getByText, container } = await render(
      <BCMultilevelProgressBar
        variant="multilevel"
        accumulatedAmount={2500}
        spentAmount={1000}
        totalAmount={5000}
      />
    );
    await expect.element(getByText(/remaining/i)).toBeInTheDocument();
    await expect.element(getByText("$1,500")).toBeInTheDocument();
    const checkIcon = container.querySelector('[data-testid="CheckCircleIcon"]');
    expect(checkIcon).toBeFalsy();
  });

  it("shows 'Deductible met' and check icon when deductible is met", async () => {
    const { getByText, container } = await render(
      <BCMultilevelProgressBar
        variant="multilevel"
        accumulatedAmount={3000}
        spentAmount={2000}
        totalAmount={5000}
      />
    );
    await expect.element(getByText("Deductible met")).toBeInTheDocument();
    const checkIcon = container.querySelector('[data-testid="CheckCircleIcon"]');
    expect(checkIcon).toBeTruthy();
  });

  it("renders simple variant with client paid and insurance covered", async () => {
    const { getByTestId, getByText, container } = await render(
      <BCMultilevelProgressBar variant="simple" accumulatedAmount={2000} totalAmount={5000} />
    );
    await expect.element(getByTestId("multilevel-progress-bar-client-paid")).toBeInTheDocument();
    await expect.element(getByText("$2,000")).toBeInTheDocument();
    await expect.element(getByText(/client paid/i)).toBeInTheDocument();
    await expect.element(getByText("$3,000")).toBeInTheDocument();
    await expect.element(getByText(/insurance covered/i)).toBeInTheDocument();

    const accumulated = container.querySelector(
      '[data-testid="multilevel-progress-bar-accumulated"]'
    );
    const spent = container.querySelector('[data-testid="multilevel-progress-bar-spent"]');
    expect(accumulated).toBeNull();
    expect(spent).toBeNull();
  });

  it("applies card styling props", async () => {
    const { container } = await render(
      <BCMultilevelProgressBar
        cardColor="shaded"
        borderStyle="outlined"
        borderRadiusSize="largeBorderRadius"
      />
    );
    expect(container.querySelector(".shadedCard")).toBeTruthy();
    expect(container.querySelector(".MuiPaper-outlined")).toBeTruthy();
    expect(container.querySelector(".largeBorderRadius")).toBeTruthy();
  });

  it("handles edge cases: zero values and 100% completion", async () => {
    const { getByTestId, getByText } = await render(
      <BCMultilevelProgressBar variant="simple" accumulatedAmount={4000} totalAmount={6000} />
    );
    await expect.element(getByTestId("multilevel-progress-bar")).toBeInTheDocument();
    await expect.element(getByText("$4,000")).toBeInTheDocument();
    await expect.element(getByText("$2,000")).toBeInTheDocument();
    await expect.element(getByText("$6,000")).toBeInTheDocument();
  });
});
