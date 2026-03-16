import { FormLabel, FormHelperText, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";

export default function BCFormControlRadioExample() {
  return (
    <BCFormControl>
      <FormLabel>Gender</FormLabel>
      <RadioGroup defaultValue="female">
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
      </RadioGroup>
      <FormHelperText>Select your gender</FormHelperText>
    </BCFormControl>
  );
}
