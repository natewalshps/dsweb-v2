import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCTabsNavigation } from "@components/BCTabsNavigation";
import { BCTabsNavigationDefaultExample } from "./examples/BCTabsNavigationDefault.example";
import { BCTabsNavigationManyTabsExample } from "./examples/BCTabsNavigationManyTabs.example";
import { BCTabsNavigationSecondTabExample } from "./examples/BCTabsNavigationSecondTab.example";

// Import example code as raw strings
import BCTabsNavigationDefaultExampleCode from "./examples/BCTabsNavigationDefault.example.tsx?raw";
import BCTabsNavigationManyTabsExampleCode from "./examples/BCTabsNavigationManyTabs.example.tsx?raw";
import BCTabsNavigationSecondTabExampleCode from "./examples/BCTabsNavigationSecondTab.example.tsx?raw";

const meta: Meta<typeof BCTabsNavigation> = {
  title: "Components/BCTabsNavigation",
  component: BCTabsNavigation,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A navigation component that combines tabs with React Router for seamless page navigation. Requires `currentValue` (current route path), `tabs` (array of tab objects with label and path), and `handleNavigate` callback to manage navigation. Use with React Router's `useLocation()` and `useNavigate()` hooks for full integration.",
      },
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BCTabsNavigation>;

export const Default: Story = {
  render: () => <BCTabsNavigationDefaultExample />,
  parameters: {
    docs: {
      description: {
        story:
          "Basic usage with three tabs. Uses HashRouter for navigation. Click on tabs to navigate between different routes. The component requires currentValue (from useLocation), tabs array, and handleNavigate callback (from useNavigate).",
      },
      source: {
        code: BCTabsNavigationDefaultExampleCode,
      },
    },
  },
};

export const WithManyTabs: Story = {
  render: () => <BCTabsNavigationManyTabsExample />,
  parameters: {
    docs: {
      description: {
        story:
          "Shows scrollable behavior when there are many tabs. Scroll buttons appear automatically to navigate through tabs.",
      },
      source: {
        code: BCTabsNavigationManyTabsExampleCode,
      },
    },
  },
};

export const SecondTabActive: Story = {
  render: () => <BCTabsNavigationSecondTabExample />,
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates starting with a different tab active (Formulary & Prior Authorization) using Navigate component to redirect from the index route to /formulary.",
      },
      source: {
        code: BCTabsNavigationSecondTabExampleCode,
      },
    },
  },
};
