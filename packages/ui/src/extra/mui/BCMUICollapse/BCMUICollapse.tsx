import React from "react";
import { Collapse as MUICollapse, CollapseProps as MUICollapseProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCollapseProps = Omit<
// MUICollapseProps,
// 'ref' | 'component'
// >;

export const BCMUICollapse = ({ ...rest }: MUICollapseProps) => <MUICollapse {...rest} />;
