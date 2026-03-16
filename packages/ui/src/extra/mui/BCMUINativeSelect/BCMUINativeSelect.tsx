import {
  NativeSelect as MUINativeSelect,
  NativeSelectProps as MUINativeSelectProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCNativeSelectProps = Omit<
// MUINativeSelectProps,
// 'ref' | 'component'
// >;

export const BCMUINativeSelect = ({ ...rest }: MUINativeSelectProps) => (
  <MUINativeSelect {...rest} />
);
