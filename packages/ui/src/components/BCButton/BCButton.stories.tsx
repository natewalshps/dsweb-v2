import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCButtonBasicExample } from "./examples/BCButtonBasic.example";
import { BCButtonColorsExample } from "./examples/BCButtonColors.example";
import { BCButtonContainedExample } from "./examples/BCButtonContained.example";
import { BCButtonDisabledElevationExample } from "./examples/BCButtonDisabledElevation.example";
import { BCButtonFileUploadExample } from "./examples/BCButtonFileUpload.example";
import { BCButtonIconColorsExample } from "./examples/BCButtonIconColors.example";
import { BCButtonIconOnlyExample } from "./examples/BCButtonIconOnly.example";
import { BCButtonIconOnlySizesExample } from "./examples/BCButtonIconOnlySizes.example";
import { BCButtonIconOnlyWithBadgeExample } from "./examples/BCButtonIconOnlyWithBadge.example";
import { BCButtonLoadingExample } from "./examples/BCButtonLoading.example";
import { BCButtonLoadingTransitionsExample } from "./examples/BCButtonLoadingTransitions.example";
import { BCButtonLoadingWithIconExample } from "./examples/BCButtonLoadingWithIcon.example";
import { BCButtonOutlinedExample } from "./examples/BCButtonOutlined.example";
import { BCButtonSizesExample } from "./examples/BCButtonSizes.example";
import { BCButtonTextExample } from "./examples/BCButtonText.example";

import BCButtonBasicExampleCode from "./examples/BCButtonBasic.example.tsx?raw";
import BCButtonColorsExampleCode from "./examples/BCButtonColors.example.tsx?raw";
import BCButtonContainedExampleCode from "./examples/BCButtonContained.example.tsx?raw";
import BCButtonDisabledElevationExampleCode from "./examples/BCButtonDisabledElevation.example.tsx?raw";
import BCButtonFileUploadExampleCode from "./examples/BCButtonFileUpload.example.tsx?raw";
import BCButtonIconColorsExampleCode from "./examples/BCButtonIconColors.example.tsx?raw";
import BCButtonIconOnlyExampleCode from "./examples/BCButtonIconOnly.example.tsx?raw";
import BCButtonIconOnlySizesExampleCode from "./examples/BCButtonIconOnlySizes.example.tsx?raw";
import BCButtonIconOnlyWithBadgeExampleCode from "./examples/BCButtonIconOnlyWithBadge.example.tsx?raw";
import BCButtonLoadingExampleCode from "./examples/BCButtonLoading.example.tsx?raw";
import BCButtonLoadingTransitionsExampleCode from "./examples/BCButtonLoadingTransitions.example.tsx?raw";
import BCButtonLoadingWithIconExampleCode from "./examples/BCButtonLoadingWithIcon.example.tsx?raw";
import BCButtonOutlinedExampleCode from "./examples/BCButtonOutlined.example.tsx?raw";
import BCButtonSizesExampleCode from "./examples/BCButtonSizes.example.tsx?raw";
import BCButtonTextExampleCode from "./examples/BCButtonText.example.tsx?raw";
import BCButtonWithIconExampleCode from "./examples/BCButtonWithIcon.example.tsx?raw";

const metaBasic = {
  title: "Components/BCButton",
  component: BCButtonBasicExample,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        code: BCButtonBasicExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof BCButtonBasicExample>;
export default metaBasic;
type Story = StoryObj<typeof metaBasic>;
export const Basic: Story = {};

export const Colors: Story = {
  render: () => <BCButtonColorsExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonColorsExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const Contained: Story = {
  render: () => <BCButtonContainedExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonContainedExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const DisabledElevation: Story = {
  render: () => <BCButtonDisabledElevationExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonDisabledElevationExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const FileUpload: Story = {
  render: () => <BCButtonFileUploadExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonFileUploadExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const IconColors: Story = {
  render: () => <BCButtonIconColorsExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonIconColorsExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const IconOnly: Story = {
  render: () => <BCButtonIconOnlyExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonIconOnlyExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const IconOnlySizes: Story = {
  render: () => <BCButtonIconOnlySizesExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonIconOnlySizesExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const IconOnlyWithBadge: Story = {
  render: () => <BCButtonIconOnlyWithBadgeExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonIconOnlyWithBadgeExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const Loading: Story = {
  render: () => <BCButtonLoadingExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonLoadingExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const LoadingTransitions: Story = {
  render: () => <BCButtonLoadingTransitionsExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonLoadingTransitionsExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const LoadingWithIcon: Story = {
  render: () => <BCButtonLoadingWithIconExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonLoadingWithIconExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const Outlined: Story = {
  render: () => <BCButtonOutlinedExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonOutlinedExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => <BCButtonSizesExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonSizesExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const Text: Story = {
  render: () => <BCButtonTextExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonTextExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const WithIconOnly: Story = {
  render: () => <BCButtonIconOnlyExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonWithIconExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};

export const WithIconColors: Story = {
  render: () => <BCButtonIconColorsExample />,
  parameters: {
    docs: {
      source: {
        code: BCButtonIconColorsExampleCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};
