import { useState } from "react";
import { Grow } from "@mui/material";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarGrowTransitionExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Grow Transition</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={4000}
        message="Snackbar with Grow transition"
        onClose={() => setOpen(false)}
        slots={{ transition: Grow }}
      />
    </>
  );
}
