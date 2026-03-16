import React from "react";
import { Card, Divider } from "@mui/material";
import clsx from "clsx";

import { BCBasicCardProps } from "./types/BCBasicCardProps";

export const BCBasicCard = React.forwardRef<HTMLDivElement, BCBasicCardProps>(
  (
    {
      dataTestId,
      borderRadiusSize,
      bottomDivider,
      borderStyle,
      cardColor,
      cardType,
      hasGutterBottom,
      children,
      zeroPadding,
      sx = {},
      ...rest
    },
    ref
  ) => {
    const updatedDataTestId = dataTestId ? `${dataTestId}-` : "";

    return (
      <Card
        className={clsx(
          "Material-baseCard",
          `${cardColor}Card`,
          borderRadiusSize || "mediumBorderRadius",
          cardType,
          zeroPadding && "zeroPadding",
          hasGutterBottom && "hasGutterBottom",
          borderStyle === "dashed" && "dashedBorder"
        )}
        elevation={borderStyle === "raised" ? 2 : 0}
        variant={borderStyle === "outlined" ? "outlined" : undefined}
        data-testid={`${updatedDataTestId}basic-card`}
        ref={ref}
        sx={zeroPadding ? { ...sx, padding: "0px !important" } : sx}
        {...rest}
      >
        {children}
        {bottomDivider && <Divider sx={{ my: 3 }} />}
      </Card>
    );
  }
);

BCBasicCard.displayName = "BCBasicCard";
