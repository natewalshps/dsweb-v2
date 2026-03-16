import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleCustomStyledExample = () => {
  return (
    <BCAlert severity="success">
      <BCAlertTitle sx={{ fontSize: "1.25rem", fontWeight: 700 }}>Custom Styled Title</BCAlertTitle>
      This alert has a custom styled title with larger font size and bold weight.
    </BCAlert>
  );
};
