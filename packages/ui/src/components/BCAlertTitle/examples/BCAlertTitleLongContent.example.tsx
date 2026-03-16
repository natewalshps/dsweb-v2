import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleLongContentExample = () => {
  return (
    <BCAlert severity="info">
      <BCAlertTitle>Important Information About Your Account</BCAlertTitle>
      This is a longer alert message that demonstrates how the alert title and content work together
      when you have more substantial information to convey to the user. The title helps organize the
      content and makes it easier to scan.
    </BCAlert>
  );
};
