import React from "react";
import { Box, Typography, useTheme, IconButton } from "@mui/material";
import Close from "@mui/icons-material/Close";
import { BCDismissibleBannerProps } from "./types/BCDismissibleBannerProps";

export const BCDismissibleBanner: React.FC<BCDismissibleBannerProps> = ({
  heading = "",
  subheading = "",
  icon,
  actions = [],
  onDismiss,
  closeIcon = <Close />,
}) => {
  const theme = useTheme();

  return (
    <Box
      display="flex"
      alignItems="center"
      py={1}
      pr={1}
      borderBottom={`1px solid ${theme.palette.grey[300]}`}
    >
      <Box p={0}>
        <IconButton onClick={onDismiss}>{closeIcon}</IconButton>
      </Box>
      {icon && <Box mr={1}>{icon}</Box>}
      <div>
        <Typography variant="h6">{heading}</Typography>
        <Typography variant="subtitle2">{subheading}</Typography>
      </div>
      <Box marginLeft="auto" display="flex">
        {actions.map((action, i) => {
          return (
            <Box pl={1} key={`action-${actions.length * i}`}>
              {action}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
