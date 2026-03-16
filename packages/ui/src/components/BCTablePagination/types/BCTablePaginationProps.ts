import { ReactNode, MouseEvent, CSSProperties, SVGElementType, ElementType } from "react";
import { SelectChangeEvent } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

export type BCRowsPerPage =
  | {
      id: number;
      value: number;
      label?: number | string | ReactNode;
    }
  | number;

export interface BCTablePaginationProps {
  /** The total number of rows */
  count: number;
  /** The zero-based index of the current page */
  page: number;
  /** The number of rows per page */
  rowsPerPage: number;

  /** If true, show the rows per page selector */
  showRowsPerPageSelector?: boolean;

  /** If true, show an error state for the rows per page selector */
  hasRowPerPageError?: boolean;

  /** Error message for the rows per page selector */
  rowPerPageError?: string | ReactNode;

  /** Callback fired when the page is changed */
  onPageChange: (event: MouseEvent<HTMLButtonElement> | null, newPage: number) => void;
  /** Callback fired when the number of rows per page is changed */
  onRowsPerPageChange?: (event: SelectChangeEvent<number>) => void;
  /** Customizes the options of the rows per page select field */
  rowsPerPageOptions?: BCRowsPerPage[];
  /** If true, show the first-page button */
  showFirstButton?: boolean;
  /** If true, show the last-page button */
  showLastButton?: boolean;
  /** If true, the component is disabled */
  disabled?: boolean;
  /** The component used for the root node. Either a string to use a HTML element or a component. */
  component?: ElementType;
  /** The size of the component */
  size?: "small" | "medium";
  /** Label for total count */
  labelTotal?: string;
  /** Label for rows per page */
  labelRowsPerPage?: string;
  /** Custom function to display page info */
  labelDisplayedRows?: (info: { from: number; to: number; count: number; page: number }) => string;
  /** The system prop that allows defining system overrides as well as additional CSS styles */
  sx?: SxProps<Theme>;
  /** Inline styles applied to the root element */
  style?: CSSProperties;
  /** CSS class applied to the root element */
  className?: string;
  /** classes applied to the root element */
  classes?: {
    root?: string;
    totalLabel?: string;
    divider?: string;
    rowsPerPageLabel?: string;
  };
  /** Custom icon component for the select dropdown */
  customIcons?: {
    dropdown?: ElementType;
  };

  slotProps?: {
    totalLabel?: ReactNode;
    divider?: ReactNode;
    rowsPerPageLabel?: ReactNode;
    noOfPagesFromRowsLabel?: ReactNode;
    nextButton?: {
      label?: string;
      icon?: SVGElementType;
      firstPageIcon?: SVGElementType;
    };
    previousButton?: {
      label?: string;
      icon?: SVGElementType;
      lastPageIcon?: SVGElementType;
    };
    totalPagesSelector?: {
      dropdownIcon?: SVGElementType;
    };
  };
}
