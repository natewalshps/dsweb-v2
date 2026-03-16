import React from "react";
import { Box, Link as MUILink } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import clsx from "clsx";
import { BCAccesibleLinkProps } from "./types/BCA11yIconLinkProps";

export const BCA11yIconLink: React.FC<BCAccesibleLinkProps> = (props) => {
  const {
    children,
    startIcon,
    endIcon,
    iconTitle,
    isBold,
    displayIconInline,
    dataTestId,
    ...rest
  } = props;

  return (
    <MUILink
      className={clsx(
        isBold && "is-bold",
        (endIcon || startIcon) && !displayIconInline && "has-icon",
        startIcon && "has-icon-start",
        endIcon && "has-icon-end"
      )}
      data-testid={dataTestId}
      {...rest}
    >
      {startIcon && (
        <>
          {startIcon}
          <Box component="span" sx={visuallyHidden} data-testid={`${dataTestId}-startIcon`}>
            {iconTitle}
          </Box>
        </>
      )}
      {children}
      {endIcon && (
        <>
          {endIcon}
          <Box component="span" sx={visuallyHidden} data-testid={`${dataTestId}-endIcon`}>
            {iconTitle}
          </Box>
        </>
      )}
    </MUILink>
  );
};
