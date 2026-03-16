import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { BCButton } from "@components/BCButton";
import { BCIconButton } from "@components/BCIconButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarDefaultExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Snackbar</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={6000}
        message="Note archived"
        onClose={() => setOpen(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        action={
          <>
            <BCButton color="secondary" size="small">
              UNDO
            </BCButton>
            <BCIconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={() => setOpen(false)}
            >
              <CloseIcon fontSize="small" />
            </BCIconButton>
          </>
        }
      />
    </>
  );
}
