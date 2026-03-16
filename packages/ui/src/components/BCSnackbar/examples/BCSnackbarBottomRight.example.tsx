import { useState } from "react";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarBottomRightExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Bottom Right Snackbar</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={4000}
        message="Message at bottom right"
        onClose={() => setOpen(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      />
    </>
  );
}
