import { ReactNode } from "react";

export interface BCDrawerProps {
  /**
   * Custom data-testid for testing
   * @default "drawer"
   */
  dataTestId?: string;

  /**
   * Whether the drawer is open
   */
  open: boolean;

  /**
   * Function to close the drawer
   */
  closeDrawer: () => void;

  /**
   * The title to display in the drawer header
   */
  title: string;

  /**
   * Title alignment
   * @default "left"
   */
  titleAlign?: "left" | "center";

  /**
   * Show divider between header and content
   * @default true
   */
  showDivider?: boolean;

  /**
   * The content to display in the drawer body
   */
  children: ReactNode;

  /**
   * The anchor position of the drawer
   * @default "right"
   */
  anchor?: "left" | "right" | "top" | "bottom";

  /**
   * The size of the drawer
   * - medium: 35vw (desktop), 100vw (mobile)
   * - large: 49vw (desktop), 100vw (mobile)
   * @default "medium"
   */
  size?: "medium" | "large";

  /**
   * Custom width for the drawer (for left/right anchors)
   * Use this if you need a specific width that doesn't match medium or large sizes
   */
  width?: string | number;
}
