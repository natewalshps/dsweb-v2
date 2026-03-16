import { BCAlert } from "@components/BCAlert";

export const BCAlertWithoutIconExample = () => {
  return (
    <BCAlert severity="info" icon={false}>
      This alert has no icon
    </BCAlert>
  );
};
