import { ReactNode } from "react";
import { Ref } from "react-hook-form";
import { BoxProps } from "@mui/material";

interface ref {
  current: Ref;
}

export type BCfieldRef = Record<string, ref>;

export interface BCfields {
  firstName: string;
  lastName: string;
  email: string;
}

export interface BCerrorFields {
  message?: string;
  type?: string;
  ref?: Ref;
}

export type BCerrors = Record<string, BCerrorFields>;

export interface BCErrorSummaryProps extends Omit<BoxProps, "title"> {
  title: string | ((errorCount: number) => ReactNode);
  isSubmitting: boolean;
  errors: BCerrors;
  renderError: (error: BCerrorFields, field: BCfieldRef) => ReactNode;
  errorSortOrder: string[];
  icon?: ReactNode;
}
