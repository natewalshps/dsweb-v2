import { ImageList as MUIImageList, ImageListProps as MUIImageListProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCImageListProps = Omit<
// MUIImageListProps,
// 'ref' | 'component'
// >;

export const BCMUIImageList = ({ ...rest }: MUIImageListProps) => <MUIImageList {...rest} />;
