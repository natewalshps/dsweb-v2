import { FormLabel, FormHelperText, FormControlLabel, Checkbox } from "@mui/material";
import { BCFormControl } from "@components/BCFormControl";

export default function BCFormControlCheckboxExample() {
  return (
    <BCFormControl>
      <FormLabel component="legend">Notifications</FormLabel>
      <FormControlLabel control={<Checkbox defaultChecked />} label="Email notifications" />
      <FormControlLabel control={<Checkbox />} label="SMS notifications" />
      <FormControlLabel control={<Checkbox />} label="Push notifications" />
      <FormHelperText>Choose your notification preferences</FormHelperText>
    </BCFormControl>
  );
}
