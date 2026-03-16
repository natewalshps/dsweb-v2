import React from "react";
import { Fade as MUIFade, FadeProps as MUIFadeProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFadeProps = Omit<
// MUIFadeProps,
// 'ref' | 'component'
// >;

export const BCMUIFade = ({ ...rest }: MUIFadeProps) => <MUIFade {...rest} />;
