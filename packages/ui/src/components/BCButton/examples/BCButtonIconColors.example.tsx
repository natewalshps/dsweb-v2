import { BCStack } from "@components/BCStack";
import { BCIconButton } from "@components/BCIconButton";
import Fingerprint from "@mui/icons-material/Fingerprint";

export const BCButtonIconColorsExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCIconButton aria-label="fingerprint" color="secondary">
        <Fingerprint />
      </BCIconButton>
      <BCIconButton aria-label="fingerprint" color="success">
        <Fingerprint />
      </BCIconButton>
    </BCStack>
  );
};
