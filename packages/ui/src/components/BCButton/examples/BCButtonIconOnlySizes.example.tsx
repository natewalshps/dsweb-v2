import { BCStack } from "@components/BCStack";
import { BCIconButton } from "@components/BCIconButton";
import DeleteIcon from "@mui/icons-material/Delete";

export const BCButtonIconOnlySizesExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCIconButton aria-label="delete" size="small">
        <DeleteIcon fontSize="inherit" />
      </BCIconButton>
      <BCIconButton aria-label="delete" size="small">
        <DeleteIcon fontSize="small" />
      </BCIconButton>
      <BCIconButton aria-label="delete" size="large">
        <DeleteIcon />
      </BCIconButton>
      <BCIconButton aria-label="delete" size="large">
        <DeleteIcon fontSize="inherit" />
      </BCIconButton>
    </BCStack>
  );
};
