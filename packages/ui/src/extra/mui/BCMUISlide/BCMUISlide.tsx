import { Slide as MUISlide, SlideProps as MUISlideProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSlideProps = Omit<
// MUISlideProps,
// 'ref' | 'component'
// >;

export const BCMUISlide = ({ ...rest }: MUISlideProps) => <MUISlide {...rest} />;
