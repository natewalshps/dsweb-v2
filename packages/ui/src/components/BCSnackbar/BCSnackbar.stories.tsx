/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import CloseIcon from "@mui/icons-material/Close";

import { BCSnackbar } from "./index";
import { BCButton } from "@components/BCButton";
import { BCIconButton } from "@components/BCIconButton";
import { BCSlide } from "@components/BCSlide";
import { BCFade } from "@components/BCFade";
import { BCGrow } from "@components/BCGrow";

// Import example code as raw strings
import BCSnackbarDefaultExampleCode from "./examples/BCSnackbarDefault.example.tsx?raw";
import BCSnackbarSimpleExampleCode from "./examples/BCSnackbarSimple.example.tsx?raw";
import BCSnackbarTopCenterExampleCode from "./examples/BCSnackbarTopCenter.example.tsx?raw";
import BCSnackbarTopRightExampleCode from "./examples/BCSnackbarTopRight.example.tsx?raw";
import BCSnackbarTopLeftExampleCode from "./examples/BCSnackbarTopLeft.example.tsx?raw";
import BCSnackbarBottomRightExampleCode from "./examples/BCSnackbarBottomRight.example.tsx?raw";
import BCSnackbarBottomCenterExampleCode from "./examples/BCSnackbarBottomCenter.example.tsx?raw";
import BCSnackbarBottomLeftExampleCode from "./examples/BCSnackbarBottomLeft.example.tsx?raw";
import BCSnackbarLongMessageExampleCode from "./examples/BCSnackbarLongMessage.example.tsx?raw";
import BCSnackbarSlideTransitionExampleCode from "./examples/BCSnackbarSlideTransition.example.tsx?raw";
import BCSnackbarFadeTransitionExampleCode from "./examples/BCSnackbarFadeTransition.example.tsx?raw";
import BCSnackbarGrowTransitionExampleCode from "./examples/BCSnackbarGrowTransition.example.tsx?raw";

const meta = {
  title: "Components/BCSnackbar",
  component: BCSnackbar,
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
  argTypes: {
    message: {
      control: "text",
      description: "The message to display in the snackbar",
    },
    autoHideDuration: {
      control: "number",
      description: "Time in milliseconds before the snackbar auto-hides",
    },
    anchorOrigin: {
      description: "The anchor of the Snackbar",
    },
  },
} satisfies Meta<typeof BCSnackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default snackbar with action buttons
 */
export const Default: Story = {
  args: {
    open: false,
    autoHideDuration: 6000,
    message: "Note archived",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
    action: (
      <>
        <BCButton color="secondary" size="small">
          UNDO
        </BCButton>
        <BCIconButton size="small" aria-label="close" color="inherit">
          <CloseIcon fontSize="small" />
        </BCIconButton>
      </>
    ),
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarDefaultExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ action, open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
          action={action}
        />
      </>
    );
  },
};

/**
 * Simple snackbar without actions
 */
export const Simple: Story = {
  args: {
    open: false,
    autoHideDuration: 3000,
    message: "This is a simple snackbar message",
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarSimpleExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Simple Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar positioned at top center
 */
export const TopCenter: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Message at top center",
    anchorOrigin: {
      vertical: "top",
      horizontal: "center",
    },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarTopCenterExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Top Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar positioned at top right
 */
export const TopRight: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Message at top right",
    anchorOrigin: {
      vertical: "top",
      horizontal: "right",
    },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarTopRightExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Top Right Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar positioned at top left
 */
export const TopLeft: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Message at top left",
    anchorOrigin: {
      vertical: "top",
      horizontal: "left",
    },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarTopLeftExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Top Left Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar positioned at bottom right
 */
export const BottomRight: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Message at bottom right",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarBottomRightExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Bottom Right Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar positioned at bottom center
 */
export const BottomCenter: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Message at bottom center",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "center",
    },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarBottomCenterExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Bottom Center Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar positioned at bottom left
 */
export const BottomLeft: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Message at bottom left",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "left",
    },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarBottomLeftExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Bottom Left Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar with longer message
 */
export const LongMessage: Story = {
  args: {
    open: false,
    autoHideDuration: 6000,
    message:
      "This is a much longer snackbar message that demonstrates how the component handles extended text content",
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarLongMessageExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Long Message Snackbar
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar with Slide transition
 */
export const SlideTransition: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Snackbar with Slide transition",
    slots: { transition: BCSlide },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarSlideTransitionExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Slide Transition
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar with Fade transition
 */
export const FadeTransition: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Snackbar with Fade transition",
    slots: { transition: BCFade },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarFadeTransitionExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Fade Transition
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};

/**
 * Snackbar with Grow transition
 */
export const GrowTransition: Story = {
  args: {
    open: false,
    autoHideDuration: 4000,
    message: "Snackbar with Grow transition",
    slots: { transition: BCGrow },
  },
  parameters: {
    docs: {
      source: {
        code: BCSnackbarGrowTransitionExampleCode,
      },
    },
  },
  render: function render(args: any) {
    const [{ open }, updateArgs] = useArgs();
    return (
      <>
        <BCButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Grow Transition
        </BCButton>
        <BCSnackbar
          {...args}
          open={open}
          onClose={() => {
            updateArgs({ open: false });
          }}
        />
      </>
    );
  },
};
