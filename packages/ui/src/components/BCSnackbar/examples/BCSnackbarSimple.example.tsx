import { useState } from "react";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarSimpleExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Simple Snackbar</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={3000}
        message="This is a simple snackbar message"
        onClose={() => setOpen(false)}
      />
    </>
  );
}
