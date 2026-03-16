import React from "react";
import { Box, Link as MUILink } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import clsx from "clsx";
import { BCAccessibleLinkProps } from "./types/BCLinkProps";

export const BCLink: React.FC<BCAccessibleLinkProps> = (props) => {
  const { children, startIcon, endIcon, iconTitle, isBold, displayIconInline, ...rest } = props;

  return (
    <MUILink
      className={clsx(
        isBold && "is-bold",
        (endIcon || startIcon) && !displayIconInline && "has-icon",
        startIcon && "has-icon-start",
        endIcon && "has-icon-end"
      )}
      {...rest}
    >
      {startIcon && (
        <>
          {startIcon}
          <Box component="span" sx={visuallyHidden}>
            {iconTitle}
          </Box>
        </>
      )}
      {children}
      {endIcon && (
        <>
          {endIcon}
          <Box component="span" sx={visuallyHidden}>
            {iconTitle}
          </Box>
        </>
      )}
    </MUILink>
  );
};
