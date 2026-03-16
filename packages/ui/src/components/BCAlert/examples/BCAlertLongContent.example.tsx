import { BCAlert } from "@components/BCAlert";

export const BCAlertLongContentExample = () => {
  return (
    <BCAlert severity="warning">
      This is a warning alert with a longer message to demonstrate how the alert handles multiple
      lines of text. The alert will expand to accommodate the content while maintaining proper
      styling and readability.
    </BCAlert>
  );
};
