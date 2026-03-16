import { FormLabel, FormHelperText } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";
import { BCTextField } from "@components/BCTextField";

export const BCFormControlDisabledExample = () => {
  return (
    <BCFormControl disabled>
      <FormLabel>Disabled Field</FormLabel>
      <BCTextField variant="outlined" placeholder="This field is disabled" disabled />
      <FormHelperText>This field cannot be edited</FormHelperText>
    </BCFormControl>
  );
};
