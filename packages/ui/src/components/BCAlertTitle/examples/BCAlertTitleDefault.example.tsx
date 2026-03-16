import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleDefaultExample = () => {
  return (
    <BCAlert severity="info">
      <BCAlertTitle>Info Alert Title</BCAlertTitle>
      This is the alert content with a title.
    </BCAlert>
  );
};
