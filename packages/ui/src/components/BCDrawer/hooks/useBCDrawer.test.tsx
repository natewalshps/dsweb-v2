import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { useBCDrawer } from "./useBCDrawer";

// Wrapper component to test the hook
const TestComponent = ({ initialOpen = false }: { initialOpen?: boolean }) => {
  const { open, openDrawer, closeDrawer, toggleDrawer } = useBCDrawer(initialOpen);

  return (
    <div>
      <div data-testid="open-state">{open ? "open" : "closed"}</div>
      <button data-testid="open-button" onClick={openDrawer}>
        Open
      </button>
      <button data-testid="close-button" onClick={closeDrawer}>
        Close
      </button>
      <button data-testid="toggle-button" onClick={toggleDrawer}>
        Toggle
      </button>
    </div>
  );
};

describe("useBCDrawer", () => {
  it("initializes with default closed state", async () => {
    const { getByTestId } = await render(<TestComponent />);
    const state = getByTestId("open-state");
    await expect.element(state).toHaveTextContent("closed");
  });

  it("initializes with custom open state", async () => {
    const { getByTestId } = await render(<TestComponent initialOpen={true} />);
    const state = getByTestId("open-state");
    await expect.element(state).toHaveTextContent("open");
  });

  it("opens the drawer when openDrawer is called", async () => {
    const { getByTestId } = await render(<TestComponent />);
    const state = getByTestId("open-state");
    const openButton = getByTestId("open-button");

    await expect.element(state).toHaveTextContent("closed");

    await openButton.click();
    await expect.element(state).toHaveTextContent("open");
  });

  it("closes the drawer when closeDrawer is called", async () => {
    const { getByTestId } = await render(<TestComponent initialOpen={true} />);
    const state = getByTestId("open-state");
    const closeButton = getByTestId("close-button");

    await expect.element(state).toHaveTextContent("open");

    await closeButton.click();
    await expect.element(state).toHaveTextContent("closed");
  });

  it("toggles the drawer state when toggleDrawer is called", async () => {
    const { getByTestId } = await render(<TestComponent />);
    const state = getByTestId("open-state");
    const toggleButton = getByTestId("toggle-button");

    await expect.element(state).toHaveTextContent("closed");

    await toggleButton.click();
    await expect.element(state).toHaveTextContent("open");

    await toggleButton.click();
    await expect.element(state).toHaveTextContent("closed");
  });

  it("handles multiple open calls correctly", async () => {
    const { getByTestId } = await render(<TestComponent />);
    const state = getByTestId("open-state");
    const openButton = getByTestId("open-button");

    await openButton.click();
    await expect.element(state).toHaveTextContent("open");

    await openButton.click();
    await expect.element(state).toHaveTextContent("open");
  });

  it("handles multiple close calls correctly", async () => {
    const { getByTestId } = await render(<TestComponent initialOpen={true} />);
    const state = getByTestId("open-state");
    const closeButton = getByTestId("close-button");

    await closeButton.click();
    await expect.element(state).toHaveTextContent("closed");

    await closeButton.click();
    await expect.element(state).toHaveTextContent("closed");
  });

  it("handles sequential operations correctly", async () => {
    const { getByTestId } = await render(<TestComponent />);
    const state = getByTestId("open-state");
    const openButton = getByTestId("open-button");
    const closeButton = getByTestId("close-button");
    const toggleButton = getByTestId("toggle-button");

    await openButton.click();
    await expect.element(state).toHaveTextContent("open");

    await closeButton.click();
    await expect.element(state).toHaveTextContent("closed");

    await toggleButton.click();
    await expect.element(state).toHaveTextContent("open");

    await toggleButton.click();
    await expect.element(state).toHaveTextContent("closed");
  });
});
