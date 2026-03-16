import React from "react";
import { BCButton } from "@components/BCButton";
import { BCFormControlLabel } from "@components/BCFormControlLabel";
import { BCSwitch } from "@components/BCSwitch";
import { BCBox } from "@components/BCBox";
import SaveIcon from "@mui/icons-material/Save";
import SendIcon from "@mui/icons-material/Send";

export const BCButtonLoadingTransitionsExample = () => {
  const [loading, setLoading] = React.useState(true);
  function handleClick() {
    setLoading(true);
  }

  return (
    <div>
      <BCFormControlLabel
        sx={{ display: "block" }}
        control={
          <BCSwitch
            checked={loading}
            onChange={() => setLoading(!loading)}
            name="loading"
            color="primary"
          />
        }
        label="Loading"
      />
      <BCBox sx={{ "& > button": { m: 1 } }}>
        <BCButton size="small" onClick={handleClick} loading={loading} variant="outlined" disabled>
          Disabled
        </BCButton>
        <BCButton
          size="small"
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </BCButton>
        <BCButton
          size="small"
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </BCButton>
        <BCButton
          size="small"
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </BCButton>
      </BCBox>
      <BCBox sx={{ "& > button": { m: 1 } }}>
        <BCButton onClick={handleClick} loading={loading} variant="outlined" disabled>
          Disabled
        </BCButton>
        <BCButton
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </BCButton>
        <BCButton
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </BCButton>
        <BCButton
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </BCButton>
      </BCBox>
    </div>
  );
};
