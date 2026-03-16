import { FormLabel, FormHelperText } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";
import { BCTextField } from "@components/BCTextField";

export const BCFormControlErrorExample = () => {
  return (
    <BCFormControl error>
      <FormLabel>Email</FormLabel>
      <BCTextField variant="outlined" placeholder="Enter your email" error />
      <FormHelperText>Please enter a valid email address</FormHelperText>
    </BCFormControl>
  );
};
