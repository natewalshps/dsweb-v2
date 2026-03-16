import AlarmIcon from "@mui/icons-material/Alarm";
import { BCIconButton } from "@components/BCIconButton";

export default function IconButtonExample() {
  return (
    <BCIconButton color="primary" size="medium">
      <AlarmIcon fontSize="inherit" />
    </BCIconButton>
  );
}
