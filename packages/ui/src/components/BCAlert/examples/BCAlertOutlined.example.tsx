import { BCAlert } from "@components/BCAlert";

export const BCAlertOutlinedExample = () => {
  return (
    <>
      <BCAlert severity="success" variant="outlined" sx={{ mb: 2 }}>
        This is a success alert — check it out!
      </BCAlert>
      <BCAlert severity="info" variant="outlined" sx={{ mb: 2 }}>
        This is an info alert — check it out!
      </BCAlert>
      <BCAlert severity="warning" variant="outlined" sx={{ mb: 2 }}>
        This is a warning alert — check it out!
      </BCAlert>
      <BCAlert severity="error" variant="outlined">
        This is an error alert — check it out!
      </BCAlert>
    </>
  );
};
