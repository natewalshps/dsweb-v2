import React from "react";
import { Grid } from "@mui/material";
// We are loading @mui/system this way because not all versions of
// MUI have the "version" export available
import * as muiSystem from "@mui/system";
import { GridV5Props, GridV6Props } from "./types/BCUniversalGridProps";

const muiVersion = muiSystem.version;

const isV5GridProps = (props: any): props is GridV5Props =>
  ["item", "zeroMinWidth", "xs", "sm", "md", "lg", "xl"].some((key) => key in props);

const convertGridV5ToV6Props = (v5Props: GridV5Props): GridV6Props => {
  const { xs, sm, md, lg, xl, ...rest } = v5Props;
  let size: GridV6Props["size"];
  if (
    xs !== undefined ||
    sm !== undefined ||
    md !== undefined ||
    lg !== undefined ||
    xl !== undefined
  ) {
    size = {
      xs: xs === true ? "auto" : xs,
      sm: sm === true ? "auto" : sm,
      md: md === true ? "auto" : md,
      lg: lg === true ? "auto" : lg,
      xl: xl === true ? "auto" : xl,
    };
  }
  return {
    ...rest,
    ...(size && Object.keys(size).length > 0 ? { size } : {}),
  };
};

export const BCUniversalGrid: React.FC<GridV5Props> = (props) => {
  const { children } = props;

  // Convert muiVersion to a number with undefined check
  const getMuiMajorVersion = () => {
    if (muiVersion && typeof muiVersion === "string") {
      return parseInt(muiVersion?.split(".")[0] || "5", 10);
    }
    return 5;
  };
  const muiMajorVersion = getMuiMajorVersion();
  const isV5 = muiMajorVersion === 5;
  const isV6 = muiMajorVersion === 6;
  const isV7 = muiMajorVersion === 7;

  // Determine the type of props and render accordingly

  if (isV5 && isV5GridProps(props)) {
    return <Grid {...props}>{children}</Grid>;
  } else if ((isV6 || isV7) && isV5GridProps(props)) {
    return <Grid {...convertGridV5ToV6Props(props)}>{children}</Grid>;
  }

  return <Grid {...props}>{children}</Grid>;
};
