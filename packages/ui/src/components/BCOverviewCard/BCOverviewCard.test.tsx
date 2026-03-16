import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCOverviewCard } from "./index";

describe("BCOverviewCard", () => {
  const mockItems = [
    { label: "Name", value: "John Doe" },
    { label: "Age", value: "30" },
    { label: "Email", value: "john@example.com" },
    { label: "Phone", value: "555-1234" },
  ];

  const mockFooterItems = [
    { label: "Status", value: "Active" },
    { label: "Since", value: "2024" },
  ];

  describe("Simple mode", () => {
    it("should render with title and items", async () => {
      const { getByText } = await render(
        <BCOverviewCard title="User Information" items={mockItems} cardColor="default" />
      );

      const title = getByText("User Information");
      await expect.element(title).toBeInTheDocument();

      const name = getByText("John Doe");
      await expect.element(name).toBeInTheDocument();
    });

    it("should render without items when group dividers are disabled", async () => {
      const { getByText, container } = await render(
        <BCOverviewCard title="Empty Overview" showGroupDividers={false} cardColor="default" />
      );

      const title = getByText("Empty Overview");
      await expect.element(title).toBeInTheDocument();

      expect(container.querySelector('[data-testid="items-group-0"]')).toBeNull();
    });

    it("should render without title", async () => {
      const { getByText, getByTestId } = await render(
        <BCOverviewCard items={mockItems} dataTestId="overview" cardColor="default" />
      );

      const card = getByTestId("overview-overview-card");
      await expect.element(card).toBeInTheDocument();

      const name = getByText("John Doe");
      await expect.element(name).toBeInTheDocument();
    });

    it("should render with footer items", async () => {
      const { getByText, getByTestId } = await render(
        <BCOverviewCard
          items={mockItems}
          footerItems={mockFooterItems}
          dataTestId="with-footer"
          cardColor="default"
        />
      );

      const footerElement = getByTestId("with-footer-footer-items");
      await expect.element(footerElement).toBeInTheDocument();

      const status = getByText("Active");
      await expect.element(status).toBeInTheDocument();
    });

    it("should not render footer divider when no footer items", async () => {
      const { container } = await render(<BCOverviewCard items={mockItems} cardColor="default" />);

      // Should have no divider when there are no footer items
      const dividers = container.querySelectorAll("hr");
      expect(dividers.length).toBe(0);
    });

    it("should show group dividers when enabled with more than 4 items", async () => {
      const manyItems = [
        { label: "Item 1", value: "Value 1" },
        { label: "Item 2", value: "Value 2" },
        { label: "Item 3", value: "Value 3" },
        { label: "Item 4", value: "Value 4" },
        { label: "Item 5", value: "Value 5" },
      ];

      const { container } = await render(
        <BCOverviewCard items={manyItems} showGroupDividers={true} cardColor="default" />
      );

      const dividers = container.querySelectorAll("hr");
      expect(dividers.length).toBeGreaterThan(0);
    });

    it("should not show group dividers when disabled", async () => {
      const manyItems = [
        { label: "Item 1", value: "Value 1" },
        { label: "Item 2", value: "Value 2" },
        { label: "Item 3", value: "Value 3" },
        { label: "Item 4", value: "Value 4" },
        { label: "Item 5", value: "Value 5" },
      ];

      const { container } = await render(
        <BCOverviewCard items={manyItems} showGroupDividers={false} cardColor="default" />
      );

      const dividers = container.querySelectorAll("hr");
      expect(dividers.length).toBe(0);
    });

    it("should render a single items group when dividers are disabled", async () => {
      const manyItems = [
        { label: "Item 1", value: "Value 1" },
        { label: "Item 2", value: "Value 2" },
        { label: "Item 3", value: "Value 3" },
        { label: "Item 4", value: "Value 4" },
        { label: "Item 5", value: "Value 5" },
      ];

      const { container } = await render(
        <BCOverviewCard items={manyItems} showGroupDividers={false} cardColor="default" />
      );

      const firstGroup = container.querySelector('[data-testid="items-group-0"]');
      const secondGroup = container.querySelector('[data-testid="items-group-1"]');

      expect(firstGroup).not.toBeNull();
      expect(secondGroup).toBeNull();
    });

    it("should apply mt:2 to subsequent groups when dividers are disabled", async () => {
      const manyItems = [
        { label: "Item 1", value: "Value 1" },
        { label: "Item 2", value: "Value 2" },
        { label: "Item 3", value: "Value 3" },
        { label: "Item 4", value: "Value 4" },
        { label: "Item 5", value: "Value 5" },
      ];

      // Force two groups while keeping component logic unchanged, so the mt:2 branch is exercised.
      const itemsWithPatchedReduce = [...manyItems] as typeof manyItems;
      (itemsWithPatchedReduce as unknown as { reduce: unknown }).reduce = () => [
        manyItems.slice(0, 4),
        manyItems.slice(4),
      ];

      const { container } = await render(
        <BCOverviewCard
          items={itemsWithPatchedReduce}
          showGroupDividers={false}
          cardColor="default"
        />
      );

      const secondGroup = container.querySelector(
        '[data-testid="items-group-1"]'
      ) as HTMLElement | null;
      const secondGroupWrapper = secondGroup?.parentElement ?? null;

      expect(secondGroup).not.toBeNull();
      expect(secondGroupWrapper).not.toBeNull();

      if (!secondGroupWrapper) {
        throw new Error("Expected second group wrapper to be rendered");
      }

      expect(window.getComputedStyle(secondGroupWrapper).marginTop).toBe("16px");
    });

    it("should render with custom columns", async () => {
      const { getByTestId } = await render(
        <BCOverviewCard items={mockItems} columns={4} dataTestId="multi-col" cardColor="default" />
      );

      const itemsGroup = getByTestId("multi-col-items-group-0");
      await expect.element(itemsGroup).toBeInTheDocument();
    });
  });

  describe("Sections mode", () => {
    const mockSections = [
      {
        subtitle: "Personal Information",
        items: [
          { label: "Name", value: "John Doe" },
          { label: "Age", value: "30" },
        ],
        footerItems: [{ label: "Status", value: "Active" }],
      },
      {
        subtitle: "Contact Information",
        items: [
          { label: "Email", value: "john@example.com" },
          { label: "Phone", value: "555-1234" },
        ],
        footerItems: [{ label: "Verified", value: "Yes" }],
      },
    ];

    it("should render sections with subtitles", async () => {
      const { getByText } = await render(
        <BCOverviewCard sections={mockSections} cardColor="default" />
      );

      const subtitle1 = getByText("Personal Information");
      await expect.element(subtitle1).toBeInTheDocument();

      const subtitle2 = getByText("Contact Information");
      await expect.element(subtitle2).toBeInTheDocument();
    });

    it("should render section items", async () => {
      const { getByText } = await render(
        <BCOverviewCard sections={mockSections} cardColor="default" />
      );

      const name = getByText("John Doe");
      await expect.element(name).toBeInTheDocument();

      const email = getByText("john@example.com");
      await expect.element(email).toBeInTheDocument();
    });

    it("should render section footer items", async () => {
      const { getByText, getByTestId } = await render(
        <BCOverviewCard sections={mockSections} dataTestId="sections" cardColor="default" />
      );

      const footer0 = getByTestId("sections-section-0-footer-items");
      await expect.element(footer0).toBeInTheDocument();

      const status = getByText("Active");
      await expect.element(status).toBeInTheDocument();
    });

    it("should show section dividers when enabled", async () => {
      const { container } = await render(
        <BCOverviewCard sections={mockSections} showSectionDividers={true} cardColor="default" />
      );

      const dividers = container.querySelectorAll("hr");
      // Should have dividers between sections + footer dividers for each section
      expect(dividers.length).toBeGreaterThan(0);
    });

    it("should not show section dividers when disabled", async () => {
      const sectionsWithoutFooter = [
        {
          subtitle: "Section 1",
          items: [{ label: "Item 1", value: "Value 1" }],
        },
        {
          subtitle: "Section 2",
          items: [{ label: "Item 2", value: "Value 2" }],
        },
      ];

      const { container } = await render(
        <BCOverviewCard
          sections={sectionsWithoutFooter}
          showSectionDividers={false}
          cardColor="default"
        />
      );

      const dividers = container.querySelectorAll("hr");
      // Should have no dividers when showSectionDividers is false and no footerItems
      expect(dividers.length).toBe(0);
    });

    it("should render section without subtitle", async () => {
      const sectionsNoSubtitle = [
        {
          items: [{ label: "Name", value: "John" }],
        },
      ];

      const { getByText } = await render(
        <BCOverviewCard sections={sectionsNoSubtitle} cardColor="default" />
      );

      const value = getByText("John");
      await expect.element(value).toBeInTheDocument();
    });
  });

  describe("Layout variants", () => {
    it("should render with horizontal item layout", async () => {
      const { getByText } = await render(
        <BCOverviewCard items={mockItems} itemLayout="horizontal" cardColor="default" />
      );

      const label = getByText("Name");
      await expect.element(label).toBeInTheDocument();
    });

    it("should render with vertical item layout", async () => {
      const { getByText } = await render(
        <BCOverviewCard items={mockItems} itemLayout="vertical" cardColor="default" />
      );

      const label = getByText("Name");
      await expect.element(label).toBeInTheDocument();
    });
  });

  describe("Card styling", () => {
    it("should apply custom data-testid", async () => {
      const { getByTestId } = await render(
        <BCOverviewCard items={mockItems} dataTestId="custom" cardColor="default" />
      );

      const card = getByTestId("custom-overview-card");
      await expect.element(card).toBeInTheDocument();
    });

    it("should render with border style", async () => {
      const { getByTestId } = await render(
        <BCOverviewCard
          items={mockItems}
          borderStyle="outlined"
          dataTestId="bordered"
          cardColor="default"
        />
      );

      const card = getByTestId("bordered-overview-card");
      await expect.element(card).toBeInTheDocument();
    });

    it("should render with zero padding", async () => {
      const { getByTestId } = await render(
        <BCOverviewCard items={mockItems} zeroPadding dataTestId="zero-pad" cardColor="default" />
      );

      const card = getByTestId("zero-pad-overview-card");
      await expect.element(card).toBeInTheDocument();
    });
  });
});
