import { useState } from "react";
import { BCButton } from "@components/BCButton";
import { BCSnackbar } from "@components/BCSnackbar";

export default function BCSnackbarLongMessageExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BCButton onClick={() => setOpen(true)}>Open Long Message Snackbar</BCButton>
      <BCSnackbar
        open={open}
        autoHideDuration={6000}
        message="This is a much longer snackbar message that demonstrates how the component handles extended text content"
        onClose={() => setOpen(false)}
      />
    </>
  );
}
