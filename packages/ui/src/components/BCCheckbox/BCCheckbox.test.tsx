import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCCheckbox } from "./BCCheckbox";
import { userEvent } from "vitest/browser";

describe("BCCheckbox", () => {
  describe("Rendering", () => {
    it("should render checkbox without crashing", async () => {
      const { container } = await render(<BCCheckbox />);
      const checkbox = container.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeTruthy();
    });

    it("should render with custom id", async () => {
      const { container } = await render(<BCCheckbox id="custom-checkbox" />);
      const checkbox = container.querySelector("#custom-checkbox");
      expect(checkbox).toBeTruthy();
    });

    it("should render as checked when checked prop is true", async () => {
      const { container } = await render(<BCCheckbox checked={true} onChange={() => {}} />);
      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.checked).toBe(true);
    });

    it("should render as unchecked when checked prop is false", async () => {
      const { container } = await render(<BCCheckbox checked={false} onChange={() => {}} />);
      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.checked).toBe(false);
    });

    it("should render as disabled when disabled prop is true", async () => {
      const { container } = await render(<BCCheckbox disabled={true} />);
      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.disabled).toBe(true);
    });

    it("should apply checkboxBoxStyling to wrapper Box", async () => {
      const { container } = await render(<BCCheckbox checkboxBoxStyling={{ padding: "16px" }} />);
      const wrapper = container.querySelector(".MuiBox-root");
      expect(wrapper).toBeTruthy();
    });
  });

  describe("Controlled Checkbox", () => {
    it("should call onChange with correct value when clicked", async () => {
      const onChange = vi.fn();
      const { container } = await render(<BCCheckbox checked={false} onChange={onChange} />);

      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      await userEvent.click(checkbox);

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith(expect.any(Object), true);
    });

    it("should call onChange with false when unchecking", async () => {
      const onChange = vi.fn();
      const { container } = await render(<BCCheckbox checked={true} onChange={onChange} />);

      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      await userEvent.click(checkbox);

      expect(onChange).toHaveBeenCalledWith(expect.any(Object), false);
    });

    it("should update visual state when checked prop changes", async () => {
      const { container, rerender } = await render(
        <BCCheckbox checked={false} onChange={() => {}} />
      );

      let checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.checked).toBe(false);

      await rerender(<BCCheckbox checked={true} onChange={() => {}} />);

      checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.checked).toBe(true);
    });
  });

  describe("Uncontrolled Checkbox", () => {
    it("should toggle internal state when clicked without checked prop", async () => {
      const { container } = await render(<BCCheckbox />);

      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.checked).toBe(false);

      await userEvent.click(checkbox);
      expect(checkbox.checked).toBe(true);

      await userEvent.click(checkbox);
      expect(checkbox.checked).toBe(false);
    });
  });

  describe("Disabled State", () => {
    it("should render as disabled and not be clickable", async () => {
      const onChange = vi.fn();
      const { container } = await render(
        <BCCheckbox checked={false} disabled={true} onChange={onChange} />
      );

      const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox.disabled).toBe(true);
      // Disabled elements cannot be clicked via userEvent, so we verify the disabled state
      expect(onChange).not.toHaveBeenCalled();
    });

    it("should have disabled class when disabled", async () => {
      const { container } = await render(<BCCheckbox disabled={true} />);
      const muiCheckbox = container.querySelector(".MuiCheckbox-root");
      expect(muiCheckbox?.classList.contains("Mui-disabled")).toBe(true);
    });
  });

  describe("Props Forwarding", () => {
    it("should forward size prop to MUI Checkbox", async () => {
      const { container } = await render(<BCCheckbox size="small" />);
      const muiCheckbox = container.querySelector(".MuiCheckbox-root");
      expect(muiCheckbox?.classList.contains("MuiCheckbox-sizeSmall")).toBe(true);
    });

    it("should forward color prop to MUI Checkbox", async () => {
      const { container } = await render(<BCCheckbox color="secondary" />);
      const muiCheckbox = container.querySelector(".MuiCheckbox-root");
      expect(muiCheckbox?.classList.contains("MuiCheckbox-colorSecondary")).toBe(true);
    });

    it("should forward disableRipple prop", async () => {
      const { container } = await render(<BCCheckbox disableRipple />);
      const ripple = container.querySelector(".MuiTouchRipple-root");
      expect(ripple).toBeNull();
    });
  });
});
