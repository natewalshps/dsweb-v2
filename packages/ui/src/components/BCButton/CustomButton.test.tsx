import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCButton } from "./index";

describe("CustomButton", () => {
  it("should render with the provided label", async () => {
    const { getByRole } = await render(<BCButton>Click Me</BCButton>);
    const button = getByRole("button", { name: /click me/i });
    await expect.element(button).toBeInTheDocument();
  });

  it("should render as a Material-UI contained variant", async () => {
    const { container } = await render(
      <BCButton variant="contained">This is a Test Button</BCButton>
    );
    const button = container.querySelector("button");
    await expect.element(button).toHaveClass("MuiButton-contained");
  });

  it("should display the correct text content", async () => {
    const { getByText } = await render(<BCButton>Save & Continue</BCButton>);
    const element = getByText("Save & Continue");
    await expect.element(element).toBeInTheDocument();
  });

  it("should handle empty label", async () => {
    const { getByRole } = await render(<BCButton></BCButton>);
    const button = getByRole("button");
    await expect.element(button).toBeInTheDocument();
    await expect.element(button).toHaveTextContent("");
  });

  it("should handle long labels", async () => {
    const longLabel = "This is a very long button label that might wrap";
    const { getByText } = await render(<BCButton>{longLabel}</BCButton>);
    const element = getByText(longLabel);
    await expect.element(element).toBeInTheDocument();
  });

  it("should render with special characters", async () => {
    const labelWithSpecialChars = "Save & Continue →";
    const { getByText } = await render(<BCButton>{labelWithSpecialChars}</BCButton>);
    const element = getByText(labelWithSpecialChars);
    await expect.element(element).toBeInTheDocument();
  });

  it("should be accessible with proper button role", async () => {
    const { getByRole } = await render(<BCButton>Accessible Button</BCButton>);
    const button = getByRole("button");
    await expect.element(button).toBeInTheDocument();
  });

  it("should match snapshot", async () => {
    const { container } = await render(<BCButton>Snapshot Test</BCButton>);
    expect(container).toMatchSnapshot();
  });
});
