import { BCButton } from "@components/BCButton";
import { BCStack } from "@components/BCStack";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";

export const BCButtonWithIconExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCButton variant="outlined" startIcon={<DeleteIcon />}>
        Delete
      </BCButton>
      <BCButton variant="contained" endIcon={<SendIcon />}>
        Send
      </BCButton>
    </BCStack>
  );
};
