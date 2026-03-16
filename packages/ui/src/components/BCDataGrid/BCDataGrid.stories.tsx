import type { Meta } from "@storybook/react-vite";

import { BCDataGrid } from "./index";
import { BCDataGridDefaultExample } from "./examples/BCDataGridDefault.example";

// Import example code as raw strings
import BCDataGridDefaultExampleCode from "./examples/BCDataGridDefault.example.tsx?raw";

const meta = {
  title: "Components/BCDataGrid",
  component: BCDataGrid,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof BCDataGrid>;

export default meta;

/**
 * Default Box component with basic content
 */
export const Default = {
  render: () => <BCDataGridDefaultExample />,
  parameters: {
    docs: {
      source: {
        code: BCDataGridDefaultExampleCode,
      },
    },
  },
};
