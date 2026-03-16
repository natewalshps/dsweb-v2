import { BCButton } from "@components/BCButton";
import { BCStack } from "@components/BCStack";

export const BCButtonOutlinedExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCButton variant="outlined">Primary</BCButton>
      <BCButton variant="outlined" disabled>
        Disabled
      </BCButton>
      <BCButton variant="outlined" href="#outlined-buttons">
        Link
      </BCButton>
    </BCStack>
  );
};
