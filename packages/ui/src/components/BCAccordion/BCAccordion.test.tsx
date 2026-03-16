import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import BCAccordion from "./BCAccordion";
import type { BCAccordionItem } from "./types/BCAccordionProps";

const sampleItems: BCAccordionItem[] = [
  { id: "a", title: "First", content: "First panel content" },
  { id: "b", title: "Second", content: "Second panel content" },
  { id: "c", title: "Third", content: "Third panel content" },
];

describe("BCAccordion", () => {
  describe("rendering", () => {
    it("renders all items", async () => {
      const { getByText } = await render(<BCAccordion items={sampleItems} />);
      await expect.element(getByText("First")).toBeInTheDocument();
      await expect.element(getByText("Second")).toBeInTheDocument();
      await expect.element(getByText("Third")).toBeInTheDocument();
    });

    it("renders empty state when no items provided", async () => {
      const { container } = await render(<BCAccordion items={[]} />);
      const accordions = container.querySelectorAll(".MuiAccordion-root");
      expect(accordions.length).toBe(0);
    });

    it("renders rightAdornment when provided", async () => {
      const itemsWithAdornment: BCAccordionItem[] = [
        {
          id: "a",
          title: "With Adornment",
          content: "Content",
          rightAdornment: <span data-testid="adornment">Badge</span>,
        },
      ];
      const { getByTestId } = await render(<BCAccordion items={itemsWithAdornment} />);
      await expect.element(getByTestId("adornment")).toBeInTheDocument();
    });

    it("applies className prop to container", async () => {
      const { container } = await render(
        <BCAccordion items={sampleItems} className="custom-class" />
      );
      const containerEl = container.firstChild as HTMLElement;
      expect(containerEl.classList.contains("custom-class")).toBe(true);
    });
  });

  describe("expand/collapse behavior", () => {
    it("expands a panel on click", async () => {
      const { getByText } = await render(<BCAccordion items={sampleItems} />);
      await userEvent.click(getByText("First"));
      await expect.element(getByText("First panel content")).toBeVisible();
    });

    it("collapses an expanded panel on click", async () => {
      const { getByRole, container } = await render(
        <BCAccordion items={sampleItems} defaultOpenIds={["a"]} />
      );
      // Panel should be expanded initially
      const accordion = container.querySelector(".MuiAccordion-root");
      expect(accordion?.classList.contains("Mui-expanded")).toBe(true);
      // Click to collapse
      await userEvent.click(getByRole("button", { name: /First/i }));
      // Wait for collapse animation
      await new Promise((r) => setTimeout(r, 300));
      // With unmountOnExit, content region should not have the content
      expect(accordion?.classList.contains("Mui-expanded")).toBe(false);
    });

    it("expands panel with defaultOpenIds", async () => {
      const { getByText } = await render(
        <BCAccordion items={sampleItems} defaultOpenIds={["b"]} />
      );
      await expect.element(getByText("Second panel content")).toBeVisible();
    });
  });

  describe("allowMultiple behavior", () => {
    it("allows multiple panels open when allowMultiple=true (default)", async () => {
      const { getByText } = await render(<BCAccordion items={sampleItems} />);
      await userEvent.click(getByText("First"));
      await userEvent.click(getByText("Second"));
      await expect.element(getByText("First panel content")).toBeVisible();
      await expect.element(getByText("Second panel content")).toBeVisible();
    });

    it("collapses other panels when allowMultiple=false", async () => {
      const { getByRole, container } = await render(
        <BCAccordion items={sampleItems} allowMultiple={false} />
      );
      await userEvent.click(getByRole("button", { name: /First/i }));
      await new Promise((r) => setTimeout(r, 100));
      // First panel should be expanded
      const firstAccordion = container.querySelectorAll(".MuiAccordion-root")[0];
      expect(firstAccordion?.classList.contains("Mui-expanded")).toBe(true);

      await userEvent.click(getByRole("button", { name: /Second/i }));
      await new Promise((r) => setTimeout(r, 100));
      // Second panel should be expanded, first should be collapsed
      const secondAccordion = container.querySelectorAll(".MuiAccordion-root")[1];
      expect(secondAccordion?.classList.contains("Mui-expanded")).toBe(true);
      expect(firstAccordion?.classList.contains("Mui-expanded")).toBe(false);
    });

    it("closes panel when clicking same panel with allowMultiple=false", async () => {
      const { getByRole, container } = await render(
        <BCAccordion items={sampleItems} allowMultiple={false} />
      );
      const firstAccordion = container.querySelector(".MuiAccordion-root");
      await userEvent.click(getByRole("button", { name: /First/i }));
      await new Promise((r) => setTimeout(r, 100));
      expect(firstAccordion?.classList.contains("Mui-expanded")).toBe(true);

      await userEvent.click(getByRole("button", { name: /First/i }));
      await new Promise((r) => setTimeout(r, 100));
      expect(firstAccordion?.classList.contains("Mui-expanded")).toBe(false);
    });
  });

  describe("controlled mode", () => {
    it("respects openIds prop in controlled mode", async () => {
      const { getByText } = await render(<BCAccordion items={sampleItems} openIds={["b"]} />);
      await expect.element(getByText("Second panel content")).toBeVisible();
    });

    it("calls onChangeOpenIds when panel is clicked", async () => {
      const handleChange = vi.fn();
      const { getByText } = await render(
        <BCAccordion items={sampleItems} onChangeOpenIds={handleChange} />
      );
      await userEvent.click(getByText("First"));
      expect(handleChange).toHaveBeenCalledWith(["a"]);
    });

    it("calls onChangeOpenIds with multiple ids when allowMultiple=true", async () => {
      const handleChange = vi.fn();
      const { getByText } = await render(
        <BCAccordion items={sampleItems} defaultOpenIds={["a"]} onChangeOpenIds={handleChange} />
      );
      await userEvent.click(getByText("Second"));
      expect(handleChange).toHaveBeenCalledWith(["a", "b"]);
    });

    it("calls onChangeOpenIds with single id when allowMultiple=false", async () => {
      const handleChange = vi.fn();
      const { getByText } = await render(
        <BCAccordion
          items={sampleItems}
          defaultOpenIds={["a"]}
          allowMultiple={false}
          onChangeOpenIds={handleChange}
        />
      );
      await userEvent.click(getByText("Second"));
      expect(handleChange).toHaveBeenCalledWith(["b"]);
    });

    it("does not update internal state when controlled", async () => {
      const handleChange = vi.fn();
      const { container } = await render(
        <BCAccordion items={sampleItems} openIds={[]} onChangeOpenIds={handleChange} />
      );
      const firstHeader = container.querySelector("#a-header") as HTMLElement;
      await userEvent.click(firstHeader);
      expect(handleChange).toHaveBeenCalled();
      // Since openIds is still [], the panel should not expand
      const firstContent = container.querySelector("#a-content");
      expect(firstContent?.textContent || "").not.toContain("First panel content");
    });
  });

  describe("disabled items", () => {
    it("renders disabled accordion and does not expand on interaction", async () => {
      const itemsWithDisabled: BCAccordionItem[] = [
        { id: "a", title: "Enabled", content: "Enabled content" },
        { id: "b", title: "Disabled", content: "Disabled content", disabled: true },
      ];
      const { container } = await render(<BCAccordion items={itemsWithDisabled} />);

      // Disabled accordion should have Mui-disabled class
      const disabledAccordion = container.querySelectorAll(".MuiAccordion-root")[1];
      expect(disabledAccordion?.classList.contains("Mui-disabled")).toBe(true);

      // Content should not be visible
      const disabledContent = container.querySelector("#b-content");
      expect(disabledContent?.textContent || "").not.toContain("Disabled content");

      // Header should have disabled attribute
      const disabledHeader = container.querySelector("#b-header");
      expect(disabledHeader?.hasAttribute("disabled")).toBe(true);
    });
  });

  describe("custom expand icon", () => {
    it("renders custom expandIcon when provided", async () => {
      const customIcon = <span data-testid="custom-icon">+</span>;
      const singleItem: BCAccordionItem[] = [
        { id: "a", title: "First", content: "First panel content" },
      ];
      const { getByTestId } = await render(
        <BCAccordion items={singleItem} expandIcon={customIcon} />
      );
      await expect.element(getByTestId("custom-icon")).toBeInTheDocument();
    });

    it("calls renderExpandIcon with expanded state", async () => {
      const renderIcon = vi.fn((expanded: boolean) => (
        <span data-testid="rendered-icon">{expanded ? "-" : "+"}</span>
      ));
      const singleItem: BCAccordionItem[] = [
        { id: "a", title: "First", content: "First panel content" },
      ];
      const { getByTestId, getByText } = await render(
        <BCAccordion items={singleItem} renderExpandIcon={renderIcon} />
      );
      // Should render with expanded=false initially
      expect(renderIcon).toHaveBeenCalledWith(false);
      await expect.element(getByTestId("rendered-icon")).toBeInTheDocument();

      // Click to expand
      await userEvent.click(getByText("First"));
      await new Promise((r) => setTimeout(r, 100));

      // Should render with expanded=true after click
      expect(renderIcon).toHaveBeenCalledWith(true);
    });

    it("prioritizes renderExpandIcon over expandIcon", async () => {
      const expandIcon = <span data-testid="expand-icon">E</span>;
      const renderIcon = vi.fn(() => <span data-testid="render-icon">R</span>);
      const singleItem: BCAccordionItem[] = [
        { id: "a", title: "First", content: "First panel content" },
      ];
      const { getByTestId, container } = await render(
        <BCAccordion items={singleItem} expandIcon={expandIcon} renderExpandIcon={renderIcon} />
      );
      await expect.element(getByTestId("render-icon")).toBeInTheDocument();
      const expandIconEl = container.querySelector('[data-testid="expand-icon"]');
      expect(expandIconEl).toBeNull();
    });
  });

  describe("accessibility", () => {
    it("has correct aria attributes", async () => {
      const { container } = await render(
        <BCAccordion items={sampleItems} defaultOpenIds={["a"]} />
      );
      const summary = container.querySelector("#a-header");
      expect(summary?.getAttribute("aria-controls")).toBe("a-content");

      const details = container.querySelector("#a-content");
      expect(details?.getAttribute("role")).toBe("region");
    });
  });
});
