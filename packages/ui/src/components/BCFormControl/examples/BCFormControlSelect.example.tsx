import { FormLabel, FormHelperText } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";
import { BCSelect } from "@components/BCSelect";
import { BCMenuItem } from "@components/BCMenuItem";

export const BCFormControlSelectExample = () => {
  return (
    <BCFormControl sx={{ minWidth: 200 }}>
      <FormLabel>Country</FormLabel>
      <BCSelect defaultValue="us">
        <BCMenuItem value="us">United States</BCMenuItem>
        <BCMenuItem value="uk">United Kingdom</BCMenuItem>
        <BCMenuItem value="ca">Canada</BCMenuItem>
        <BCMenuItem value="au">Australia</BCMenuItem>
      </BCSelect>
      <FormHelperText>Select your country</FormHelperText>
    </BCFormControl>
  );
};
