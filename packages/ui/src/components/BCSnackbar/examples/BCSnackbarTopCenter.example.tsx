import { useState } from "react";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarTopCenterExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Top Center Snackbar</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={4000}
        message="Message at top center"
        onClose={() => setOpen(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      />
    </>
  );
}
