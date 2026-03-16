import { BCButton } from "@components/BCButton";
import { BCStack } from "@components/BCStack";

export const BCButtonTextExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCButton>Primary</BCButton>
      <BCButton disabled>Disabled</BCButton>
      <BCButton href="#text-buttons">Link</BCButton>
    </BCStack>
  );
};
