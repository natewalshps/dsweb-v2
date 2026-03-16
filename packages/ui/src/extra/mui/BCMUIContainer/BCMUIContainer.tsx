import React from "react";
import { Container as MUIContainer, ContainerProps as MUIContainerProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCContainerProps = Omit<
// MUIContainerProps,
// 'ref' | 'component'
// >;

export const BCMUIContainer = ({ ...rest }: MUIContainerProps) => <MUIContainer {...rest} />;
