import { BCButton } from "@components/BCButton";
import { BCStack } from "@components/BCStack";

export const BCButtonColorsExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCButton color="secondary">Secondary</BCButton>
      <BCButton variant="contained" color="success">
        Success
      </BCButton>
      <BCButton variant="outlined" color="error">
        Error
      </BCButton>
    </BCStack>
  );
};
