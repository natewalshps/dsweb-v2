import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCBreadcrumbsBasicExample } from "./examples/BCBreadcrumbsBasic.example";
import { BCBreadcrumbsColorsExample } from "./examples/BCBreadcrumbsColors.example";
import { BCBreadcrumbsSizesExample } from "./examples/BCBreadcrumbsSizes.example";
import { BCBreadcrumbsSeparatorsExample } from "./examples/BCBreadcrumbsSeparators.example";
import { BCBreadcrumbsDefaultExample } from "./examples/BCBreadcrumbsDefault.example";
import { BCBreadcrumbsNavigationExample } from "./examples/BCBreadcrumbsNavigation.example";
import { BCBreadcrumbsNoListStyleExample } from "./examples/BCBreadcrumbsNoListStyle.example";

import BCBreadcrumbsBasicExampleCode from "./examples/BCBreadcrumbsBasic.example.tsx?raw";
import BCBreadcrumbsColorsExampleCode from "./examples/BCBreadcrumbsColors.example.tsx?raw";
import BCBreadcrumbsSizesExampleCode from "./examples/BCBreadcrumbsSizes.example.tsx?raw";
import BCBreadcrumbsSeparatorsExampleCode from "./examples/BCBreadcrumbsSeparators.example.tsx?raw";
import BCBreadcrumbsDefaultExampleCode from "./examples/BCBreadcrumbsDefault.example.tsx?raw";
import BCBreadcrumbsNavigationExampleCode from "./examples/BCBreadcrumbsNavigation.example.tsx?raw";
import BCBreadcrumbsNoListStyleExampleCode from "./examples/BCBreadcrumbsNoListStyle.example.tsx?raw";

const metaBasic = {
  title: "Components/BCBreadcrumbs",
  component: BCBreadcrumbsBasicExample,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        code: BCBreadcrumbsBasicExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof BCBreadcrumbsBasicExample>;

export default metaBasic;
type Story = StoryObj<typeof metaBasic>;

export const Basic: Story = {};

export const Colors: Story = {
  render: () => <BCBreadcrumbsColorsExample />,
  parameters: {
    docs: {
      source: {
        code: BCBreadcrumbsColorsExampleCode,
        language: "tsx",
        type: "code",
      },
      description: {
        story:
          "Breadcrumbs text color can be managed by passing the `color` prop to BCLink and BCTypography components. Supports primary, secondary, error, success, and custom colors.",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => <BCBreadcrumbsSizesExample />,
  parameters: {
    docs: {
      source: {
        code: BCBreadcrumbsSizesExampleCode,
        language: "tsx",
        type: "code",
      },
      description: {
        story:
          "Text size can be managed by passing the `fontSize` prop (small, medium, large) or using `sx` prop for custom sizes.",
      },
    },
  },
};

export const Separators: Story = {
  render: () => <BCBreadcrumbsSeparatorsExample />,
  parameters: {
    docs: {
      source: {
        code: BCBreadcrumbsSeparatorsExampleCode,
        language: "tsx",
        type: "code",
      },
      description: {
        story:
          "The separator can be customized using the `separator` prop. You can use text characters or Material-UI icons.",
      },
    },
  },
};

export const Default: Story = {
  render: () => <BCBreadcrumbsDefaultExample />,
  parameters: {
    docs: {
      source: {
        code: BCBreadcrumbsDefaultExampleCode,
        language: "tsx",
        type: "code",
      },
      description: {
        story:
          "When no props are passed, BCBreadcrumbs uses default values: forward slash (/) separator, inherit color, and medium size.",
      },
    },
  },
};

export const Navigation: Story = {
  render: () => <BCBreadcrumbsNavigationExample />,
  parameters: {
    docs: {
      source: {
        code: BCBreadcrumbsNavigationExampleCode,
        language: "tsx",
        type: "code",
      },
      description: {
        story:
          "Breadcrumbs can handle navigation by attaching onClick handlers to BCLink components. This example demonstrates route navigation handling.",
      },
    },
  },
};

export const NoListStyle: Story = {
  render: () => <BCBreadcrumbsNoListStyleExample />,
  parameters: {
    docs: {
      source: {
        code: BCBreadcrumbsNoListStyleExampleCode,
        language: "tsx",
        type: "code",
      },
      description: {
        story:
          "Demonstrates removing list-style-type using sx prop on the breadcrumbs component. This removes default list markers and can be combined with underline='none' for a cleaner look.",
      },
    },
  },
};
