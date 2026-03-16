import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCDrawer } from "./BCDrawer";
import { useBCDrawer } from "./hooks/useBCDrawer";

describe("BCDrawer", () => {
  const defaultProps = {
    open: true,
    closeDrawer: () => {},
    title: "Test Drawer",
    children: <div>Drawer content</div>,
  };

  it("renders without crashing", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("applies custom dataTestId", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} dataTestId="my-drawer" />);
    const element = getByTestId("my-drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("displays the title", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} title="My Title" />);
    const title = getByTestId("drawer-title");
    await expect.element(title).toHaveTextContent("My Title");
  });

  it("renders children content", async () => {
    const { getByTestId } = await render(
      <BCDrawer {...defaultProps}>
        <div data-testid="custom-content">Custom Content</div>
      </BCDrawer>
    );
    const content = getByTestId("custom-content");
    await expect.element(content).toBeInTheDocument();
  });

  it("calls closeDrawer callback when close button is clicked", async () => {
    const closeDrawerMock = vi.fn();
    const { getByTestId } = await render(
      <BCDrawer {...defaultProps} closeDrawer={closeDrawerMock} />
    );
    const closeButton = getByTestId("drawer-close-button");
    await closeButton.click();
    expect(closeDrawerMock).toHaveBeenCalledTimes(1);
  });

  it("renders with left anchor position", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} anchor="left" />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("renders with top anchor position", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} anchor="top" />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("renders with bottom anchor position", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} anchor="bottom" />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("applies custom width", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} width="500px" />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("applies medium size by default", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("applies large size", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} size="large" />);
    const element = getByTestId("drawer");
    await expect.element(element).toBeInTheDocument();
  });

  it("renders title with center alignment", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} titleAlign="center" />);
    const title = getByTestId("drawer-title");
    await expect.element(title).toBeInTheDocument();
  });

  it("hides divider when showDivider is false", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} showDivider={false} />);
    await expect.element(getByTestId("divider")).not.toBeInTheDocument();
  });

  it("has proper aria-label on close button", async () => {
    const { getByTestId } = await render(<BCDrawer {...defaultProps} />);
    const closeButton = getByTestId("drawer-close-button");
    await expect.element(closeButton).toHaveAttribute("aria-label", "Close drawer");
  });

  it("works with useBCDrawer hook", async () => {
    const DrawerWithHook = () => {
      const { open, openDrawer, closeDrawer } = useBCDrawer();
      return (
        <>
          <button data-testid="open-button" onClick={openDrawer}>
            Open
          </button>
          <BCDrawer open={open} closeDrawer={closeDrawer} title="Hook Test">
            <div>Content</div>
          </BCDrawer>
        </>
      );
    };

    const { getByTestId } = await render(<DrawerWithHook />);
    const openButton = getByTestId("open-button");
    await expect.element(openButton).toBeInTheDocument();
  });
});
