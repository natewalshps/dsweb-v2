import { BCButton } from "@components/BCButton";
import { BCStack } from "@components/BCStack";

export const BCButtonContainedExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCButton variant="contained">Contained</BCButton>
      <BCButton variant="contained" disabled>
        Disabled
      </BCButton>
      <BCButton variant="contained" href="#contained-buttons">
        Link
      </BCButton>
    </BCStack>
  );
};
