import { Slider as MUISlider, SliderProps as MUISliderProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSliderProps = Omit<
// MUISliderProps,
// 'ref' | 'component'
// >;

export const BCMUISlider = ({ ...rest }: MUISliderProps) => <MUISlider {...rest} />;
