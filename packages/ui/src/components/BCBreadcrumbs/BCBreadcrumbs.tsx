import React from "react";
import {
  Breadcrumbs as MUIBreadcrumbs,
  BreadcrumbsProps as MUIBreadcrumbsProps,
} from "@mui/material";

export const BCBreadcrumbs: React.FC<MUIBreadcrumbsProps> = ({ ...rest }) => {
  return <MUIBreadcrumbs {...rest} />;
};

export default BCBreadcrumbs;

export type { BreadcrumbsProps as BCBreadcrumbsProps } from "@mui/material";
