import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleSeveritiesExample = () => {
  return (
    <>
      <BCAlert severity="success" sx={{ mb: 2 }}>
        <BCAlertTitle>Success</BCAlertTitle>
        This is a success alert with a title.
      </BCAlert>
      <BCAlert severity="info" sx={{ mb: 2 }}>
        <BCAlertTitle>Info</BCAlertTitle>
        This is an info alert with a title.
      </BCAlert>
      <BCAlert severity="warning" sx={{ mb: 2 }}>
        <BCAlertTitle>Warning</BCAlertTitle>
        This is a warning alert with a title.
      </BCAlert>
      <BCAlert severity="error">
        <BCAlertTitle>Error</BCAlertTitle>
        This is an error alert with a title.
      </BCAlert>
    </>
  );
};
