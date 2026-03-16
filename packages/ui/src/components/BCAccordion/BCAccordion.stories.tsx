import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCAccordionDefaultExample } from "./examples/BCAccordionDefault.example";
import { BCAccordionSingleExample } from "./examples/BCAccordionSingle.example";
import { BCAccordionCustomIconsExample } from "./examples/BCAccordionCustomIcons.example";
import { BCAccordionRichContentExample } from "./examples/BCAccordionRichContent.example";
import { BCAccordionArrowIconsExample } from "./examples/BCAccordionArrowIcons.example";

import BCAccordionDefaultExampleCode from "./examples/BCAccordionDefault.example.tsx?raw";
import BCAccordionSingleExampleCode from "./examples/BCAccordionSingle.example.tsx?raw";
import BCAccordionCustomIconsExampleCode from "./examples/BCAccordionCustomIcons.example.tsx?raw";
import BCAccordionRichContentExampleCode from "./examples/BCAccordionRichContent.example.tsx?raw";
import BCAccordionArrowIconsExampleCode from "./examples/BCAccordionArrowIcons.example.tsx?raw";

const meta = {
  title: "Components/BCAccordion",
  component: BCAccordionDefaultExample,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A pill-shaped, expandable accordion component. Pass an array of `BCAccordionItem` objects and optionally control single vs. multi-expand behaviour via the `allowMultiple` prop.",
      },
      source: {
        code: BCAccordionDefaultExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof BCAccordionDefaultExample>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Multiple panels can be open simultaneously (default behaviour).
 */
export const Default: Story = {};

/**
 * Only one panel can be open at a time (`allowMultiple={false}`).
 */
export const SingleExpand: Story = {
  render: () => <BCAccordionSingleExample />,
  parameters: {
    docs: {
      source: {
        code: BCAccordionSingleExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

/**
 * Custom expand/collapse icons using the `renderExpandIcon` prop.
 * Provides full control over icons based on expanded state (e.g., +/- icons).
 */
export const CustomIcons: Story = {
  render: () => <BCAccordionCustomIconsExample />,
  parameters: {
    docs: {
      source: {
        code: BCAccordionCustomIconsExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

/**
 * Panels containing rich UI components as children.
 * Demonstrates forms, chips, lists, and nested content layouts.
 */
export const RichContent: Story = {
  render: () => <BCAccordionRichContentExample />,
  parameters: {
    docs: {
      source: {
        code: BCAccordionRichContentExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

/**
 * Arrow icons: ArrowForward when closed, KeyboardArrowDown when expanded.
 * Demonstrates directional icon transition between states.
 */
export const ArrowIcons: Story = {
  render: () => <BCAccordionArrowIconsExample />,
  parameters: {
    docs: {
      source: {
        code: BCAccordionArrowIconsExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};
