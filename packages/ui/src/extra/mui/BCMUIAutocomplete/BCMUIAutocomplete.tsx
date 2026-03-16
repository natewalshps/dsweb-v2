/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Autocomplete as MUIAutocomplete,
  AutocompleteProps as MUIAutocompleteProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCAutocompleteProps = Omit<
// MUIAutocompleteProps,
// 'ref' | 'component'
// >;

export const BCMUIAutocomplete = ({
  ...rest
}: MUIAutocompleteProps<string | undefined, any, any, any>) => <MUIAutocomplete {...rest} />;
