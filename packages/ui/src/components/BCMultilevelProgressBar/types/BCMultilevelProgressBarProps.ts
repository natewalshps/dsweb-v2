import { SxProps, Theme } from "@mui/material";

type BorderRadiusSize =
  | "xsmallBorderRadius"
  | "smallBorderRadius"
  | "mediumBorderRadius"
  | "largeBorderRadius"
  | "xlargeBorderRadius";

export interface BCMultilevelProgressBarProps {
  /**
   * Custom data-testid for testing
   * @default "multilevel-progress-bar"
   */
  dataTestId?: string;

  /**
   * Variant of the progress bar
   * @default "multilevel"
   */
  variant?: "multilevel" | "simple";

  /**
   * Subtitle text to display at the top
   */
  subtitle?: string;

  /**
   * Title text to display below subtitle
   */
  title?: string;

  /**
   * Tooltip text to display when hovering over the help icon
   */
  tooltipText?: string;

  /**
   * Total amount (will be displayed with $ formatting)
   * @default 100
   */
  totalAmount?: number;

  /**
   * Amount accumulated at the time of claim
   * - In multilevel variant: accumulated amount
   * - In simple variant: client paid amount
   * @default 0
   */
  accumulatedAmount?: number;

  /**
   * Amount spent after the accumulated amount (multilevel variant only)
   * @default 0
   */
  spentAmount?: number;

  /**
   * Background color variant of the card
   * @default "default"
   */
  cardColor?:
    | "default"
    | "transparent"
    | "shaded"
    | "shadedBackdrop"
    | "highlight"
    | "neutral"
    | "none";

  /**
   * Border style of the card
   * @default "outlined"
   */
  borderStyle?: "dashed" | "outlined" | "raised" | undefined;

  /**
   * Border radius size
   * @default "mediumBorderRadius"
   */
  borderRadiusSize?: BorderRadiusSize;

  /**
   * Custom sx prop for the card
   */
  sx?: SxProps<Theme>;
}
