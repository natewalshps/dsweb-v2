import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleFilledExample = () => {
  return (
    <>
      <BCAlert severity="success" variant="filled" sx={{ mb: 2 }}>
        <BCAlertTitle>Success Title</BCAlertTitle>
        This is a filled success alert with a title.
      </BCAlert>
      <BCAlert severity="info" variant="filled" sx={{ mb: 2 }}>
        <BCAlertTitle>Info Title</BCAlertTitle>
        This is a filled info alert with a title.
      </BCAlert>
      <BCAlert severity="warning" variant="filled" sx={{ mb: 2 }}>
        <BCAlertTitle>Warning Title</BCAlertTitle>
        This is a filled warning alert with a title.
      </BCAlert>
      <BCAlert severity="error" variant="filled">
        <BCAlertTitle>Error Title</BCAlertTitle>
        This is a filled error alert with a title.
      </BCAlert>
    </>
  );
};
