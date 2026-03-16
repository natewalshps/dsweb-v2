import { FormLabel, FormHelperText } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";
import { BCTextField } from "@components/BCTextField";

export const BCFormControlRequiredExample = () => {
  return (
    <BCFormControl required>
      <FormLabel>Required Field</FormLabel>
      <BCTextField variant="outlined" placeholder="This field is required" required />
      <FormHelperText>This field is mandatory</FormHelperText>
    </BCFormControl>
  );
};
