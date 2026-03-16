import * as React from "react";
import clsx from "clsx";
import { styled, Theme } from "@mui/material/styles";

import { BCSpinnerProps } from "./types/BCSpinnerProps";

const spinner: React.FC<BCSpinnerProps> = ({ className, ...rest }) => {
  return (
    <span
      className={clsx("spinner", className)}
      data-testid="basic-spinner"
      role="progressbar"
      {...rest}
    >
      <span className="spinner-content">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </span>
    </span>
  );
};

const BCStyledSpinner = styled(spinner)<{ variant?: BCSpinnerProps["variant"] }>(({
  theme,
  variant = "primary",
}: {
  theme: Theme;
  variant?: BCSpinnerProps["variant"];
}) => {
  // Type-safe access to theme palette
  const color = variant === "primary" ? theme.palette.primary.main : theme.palette.secondary.main;

  return {
    display: "inline-block",
    width: "24px",
    height: "24px",

    "& .spinner-content": {
      position: "relative",
      transform: "scale(0.3)",
      transformOrigin: "bottom left",
      display: "block",

      "& span": {
        transformOrigin: "40px 40px",
        animation: "spinner 1.2s linear infinite",
        display: "block",

        "&:after": {
          content: '" "',
          display: "block",
          position: "absolute",
          top: "3px",
          left: "37px",
          width: "6px",
          height: "18px",
          borderRadius: "20%",
          background: color,
        },

        "&:nth-of-type(1)": {
          transform: "rotate(0deg)",
          animationDelay: "-1.1s",
        },
        "&:nth-of-type(2)": {
          transform: "rotate(30deg)",
          animationDelay: "-1s",
        },
        "&:nth-of-type(3)": {
          transform: "rotate(60deg)",
          animationDelay: "-0.9s",
        },
        "&:nth-of-type(4)": {
          transform: "rotate(90deg)",
          animationDelay: "-0.8s",
        },
        "&:nth-of-type(5)": {
          transform: "rotate(120deg)",
          animationDelay: "-0.7s",
        },
        "&:nth-of-type(6)": {
          transform: "rotate(150deg)",
          animationDelay: "-0.6s",
        },
        "&:nth-of-type(7)": {
          transform: "rotate(180deg)",
          animationDelay: "-0.5s",
        },
        "&:nth-of-type(8)": {
          transform: "rotate(210deg)",
          animationDelay: "-0.4s",
        },
        "&:nth-of-type(9)": {
          transform: "rotate(240deg)",
          animationDelay: "-0.3s",
        },
        "&:nth-of-type(10)": {
          transform: "rotate(270deg)",
          animationDelay: "-0.2s",
        },
        "&:nth-of-type(11)": {
          transform: "rotate(300deg)",
          animationDelay: "-0.1s",
        },
        "&:nth-of-type(12)": {
          transform: "rotate(330deg)",
          animationDelay: "0s",
        },
      },
    },
  };
});

export function BCSpinner({ variant = "primary" as BCSpinnerProps["variant"] }) {
  return <BCStyledSpinner variant={variant} />;
}
