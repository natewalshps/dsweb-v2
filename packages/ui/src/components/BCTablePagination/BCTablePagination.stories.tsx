import type { Meta, StoryObj } from "@storybook/react-vite";

// Import Optum-styled example code as raw strings
import BCTablePaginationOptumDefaultExampleCode from "./examples/BCTablePaginationOptumDefault.example.tsx?raw";
import BCTablePaginationOptumDefaultExample from "./examples/BCTablePaginationOptumDefault.example";

const meta = {
  title: "Components/BCTablePagination",
  component: BCTablePaginationOptumDefaultExample,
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
} satisfies Meta<typeof BCTablePaginationOptumDefaultExample>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default table pagination with basic configuration
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTablePaginationOptumDefaultExampleCode,
      },
    },
  },
  render: function Render() {
    return <BCTablePaginationOptumDefaultExample />;
  },
};
