import {
  TextareaAutosize as MUITextareaAutosize,
  TextareaAutosizeProps as MUITextareaAutosizeProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTextareaAutosizeProps = Omit<
// MUITextareaAutosizeProps,
// 'ref' | 'component'
// >;

export const BCMUITextareaAutosize = ({ ...rest }: MUITextareaAutosizeProps) => (
  <MUITextareaAutosize {...rest} />
);
