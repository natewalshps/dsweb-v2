import { useState } from "react";
import { Slide } from "@mui/material";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarSlideTransitionExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Slide Transition</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={4000}
        message="Snackbar with Slide transition"
        onClose={() => setOpen(false)}
        slots={{ transition: Slide }}
      />
    </>
  );
}
