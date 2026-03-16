import { BCAlert } from "@components/BCAlert";
import { BCAlertTitle } from "@components/BCAlertTitle";

export const BCAlertTitleOutlinedExample = () => {
  return (
    <>
      <BCAlert severity="success" variant="outlined" sx={{ mb: 2 }}>
        <BCAlertTitle>Success Title</BCAlertTitle>
        This is an outlined success alert with a title.
      </BCAlert>
      <BCAlert severity="info" variant="outlined" sx={{ mb: 2 }}>
        <BCAlertTitle>Info Title</BCAlertTitle>
        This is an outlined info alert with a title.
      </BCAlert>
      <BCAlert severity="warning" variant="outlined" sx={{ mb: 2 }}>
        <BCAlertTitle>Warning Title</BCAlertTitle>
        This is an outlined warning alert with a title.
      </BCAlert>
      <BCAlert severity="error" variant="outlined">
        <BCAlertTitle>Error Title</BCAlertTitle>
        This is an outlined error alert with a title.
      </BCAlert>
    </>
  );
};
