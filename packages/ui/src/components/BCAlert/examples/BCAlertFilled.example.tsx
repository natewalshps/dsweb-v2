import { BCAlert } from "@components/BCAlert";

export const BCAlertFilledExample = () => {
  return (
    <>
      <BCAlert severity="success" variant="filled" sx={{ mb: 2 }}>
        This is a success alert — check it out!
      </BCAlert>
      <BCAlert severity="info" variant="filled" sx={{ mb: 2 }}>
        This is an info alert — check it out!
      </BCAlert>
      <BCAlert severity="warning" variant="filled" sx={{ mb: 2 }}>
        This is a warning alert — check it out!
      </BCAlert>
      <BCAlert severity="error" variant="filled">
        This is an error alert — check it out!
      </BCAlert>
    </>
  );
};
