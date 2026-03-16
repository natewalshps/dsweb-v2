import { BCStack } from "@components/BCStack";
import { BCIconButton } from "@components/BCIconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import AlarmIcon from "@mui/icons-material/Alarm";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

export const BCButtonIconOnlyExample = () => {
  return (
    <BCStack spacing={2} direction="row">
      <BCIconButton aria-label="delete">
        <DeleteIcon />
      </BCIconButton>
      <BCIconButton aria-label="delete" disabled color="primary">
        <DeleteIcon />
      </BCIconButton>
      <BCIconButton color="secondary" aria-label="add an alarm">
        <AlarmIcon />
      </BCIconButton>
      <BCIconButton color="primary" aria-label="add to shopping cart">
        <AddShoppingCartIcon />
      </BCIconButton>
    </BCStack>
  );
};
