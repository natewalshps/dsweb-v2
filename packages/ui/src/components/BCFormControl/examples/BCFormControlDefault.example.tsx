import { FormLabel, FormHelperText } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";
import { BCTextField } from "@components/BCTextField";

export const BCFormControlDefaultExample = () => {
  return (
    <BCFormControl>
      <FormLabel>Name</FormLabel>
      <BCTextField variant="outlined" placeholder="Enter your name" />
      <FormHelperText>Enter your full name</FormHelperText>
    </BCFormControl>
  );
};
