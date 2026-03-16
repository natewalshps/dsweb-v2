import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleWithCloseExample = () => {
  return (
    <BCAlert
      severity="warning"
      onClose={() => {
        console.log("Alert closed");
      }}
    >
      <BCAlertTitle>Dismissible Alert</BCAlertTitle>
      This alert has a title and can be dismissed.
    </BCAlert>
  );
};
