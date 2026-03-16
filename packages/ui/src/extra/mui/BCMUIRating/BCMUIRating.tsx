import { Rating as MUIRating, RatingProps as MUIRatingProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCRatingProps = Omit<
// MUIRatingProps,
// 'ref' | 'component'
// >;

export const BCMUIRating = ({ ...rest }: MUIRatingProps) => <MUIRating {...rest} />;
