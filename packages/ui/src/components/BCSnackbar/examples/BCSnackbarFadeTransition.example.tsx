import { useState } from "react";
import { Fade } from "@mui/material";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarFadeTransitionExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Fade Transition</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={4000}
        message="Snackbar with Fade transition"
        onClose={() => setOpen(false)}
        slots={{ transition: Fade }}
      />
    </>
  );
}
