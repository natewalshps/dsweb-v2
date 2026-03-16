import React from "react";
export interface BCStyledComponentProps<C> {
  id?: string;
  className?: string;
  ref?: C extends { ref?: infer RefType } ? RefType : React.Ref<unknown>;
  style?: React.CSSProperties;
}

export interface BCSpinnerProps extends BCStyledComponentProps<
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>
> {
  /** Optional color for spinner, defaults to theme primary */
  variant?: "primary" | "secondary";
  theme?: {
    palette: {
      primary: {
        main: string;
      };
      secondary: {
        main: string;
      };
    };
  };
  size?: string;
}
