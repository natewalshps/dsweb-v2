import { useState } from "react";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarTopLeftExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Top Left Snackbar</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={4000}
        message="Message at top left"
        onClose={() => setOpen(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      />
    </>
  );
}
