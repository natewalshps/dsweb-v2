import { BCAlert } from "@components/BCAlert";

export const BCAlertWithCloseExample = () => {
  return (
    <BCAlert
      severity="info"
      onClose={() => {
        console.log("Alert closed");
      }}
    >
      This alert has a close button — click it!
    </BCAlert>
  );
};
