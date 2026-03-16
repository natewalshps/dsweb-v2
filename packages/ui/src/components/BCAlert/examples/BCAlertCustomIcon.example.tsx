import { BCAlert } from "@components/BCAlert";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export const BCAlertCustomIconExample = () => {
  return (
    <BCAlert severity="success" icon={<CheckCircleOutlineIcon fontSize="inherit" />}>
      This alert has a custom icon!
    </BCAlert>
  );
};
