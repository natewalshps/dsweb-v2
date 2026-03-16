import React from "react";
import { Collapse as MuiCollapse, Divider } from "@mui/material";
import { BCCollapseProps } from "./types/BCCollapseProps";

export const BCCollapse: React.FC<React.PropsWithChildren<BCCollapseProps>> = (props) => {
  const { children, showDivider, collapsed, "data-testid": dataTestId } = props;

  return (
    <MuiCollapse in={!collapsed} sx={{ mt: showDivider ? 0 : 2 }}>
      {showDivider && <Divider aria-hidden sx={{ my: 2 }} data-testid={`divider-${dataTestId}`} />}
      {children}
    </MuiCollapse>
  );
};
