import { BCButton } from "@components/BCButton";
import { BCStack } from "@components/BCStack";

export const BCButtonBasicExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCButton variant="text">Text</BCButton>
      <BCButton variant="contained">Contained</BCButton>
      <BCButton variant="outlined">Outlined</BCButton>
    </BCStack>
  );
};
