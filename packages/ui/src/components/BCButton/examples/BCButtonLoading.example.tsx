import { BCStack } from "@components/BCStack";
import { BCButton } from "@components/BCButton";
import SaveIcon from "@mui/icons-material/Save";

export const BCButtonLoadingExample = () => {
  return (
    <BCStack spacing={2}>
      <BCStack direction="row" spacing={2}>
        <BCButton loading variant="outlined">
          Submit
        </BCButton>
        <BCButton loading loadingIndicator="Loading…" variant="outlined">
          Fetch data
        </BCButton>
        <BCButton loading loadingPosition="start" startIcon={<SaveIcon />} variant="outlined">
          Save
        </BCButton>
      </BCStack>
      <BCButton
        fullWidth
        loading
        loadingPosition="start"
        startIcon={<SaveIcon />}
        variant="outlined"
      >
        Full width
      </BCButton>
      <BCButton fullWidth loading loadingPosition="end" endIcon={<SaveIcon />} variant="outlined">
        Full width
      </BCButton>
      <BCStack direction="row" spacing={2}>
        <BCButton loading variant="outlined" loadingPosition="start">
          Submit
        </BCButton>
        <BCButton loading variant="outlined" loadingPosition="end">
          Submit
        </BCButton>
        <BCButton loading variant="outlined" loadingPosition="end" startIcon={<SaveIcon />}>
          Save
        </BCButton>
      </BCStack>
    </BCStack>
  );
};
