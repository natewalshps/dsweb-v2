import React from "react";
import { Alert, AlertTitle, List, ListItem } from "@mui/material";

import { BCerrorFields, BCErrorSummaryProps, BCfieldRef } from "./types/BCErrorSummaryProps";

export const BCErrorSummary: React.FC<BCErrorSummaryProps> = ({
  title,
  errors,
  errorSortOrder,
  isSubmitting,
  renderError,
  icon = null,
}) => {
  const [errorsList, setErrorsList] = React.useState(errors);
  const [hasErrors, setHasErrors] = React.useState(Object.keys(errorsList).length !== 0);
  const [displayTitle, setDisplayTitle] = React.useState<React.ReactNode | undefined>(
    typeof title === "string" ? title : undefined
  );
  const errorSummaryRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isSubmitting) {
      setErrorsList({ ...errors });
      setHasErrors(Object.keys(errors).length !== 0);
      errorSummaryRef?.current?.focus();
    }
  }, [isSubmitting]);

  React.useEffect(() => {
    if (typeof title !== "string") {
      setDisplayTitle(title(Object.keys(errorsList).length));
    }
  }, [errorsList]);

  React.useEffect(() => {
    if (hasErrors) {
      errorSummaryRef?.current?.focus();
    }
  }, [hasErrors]);

  return !hasErrors ? null : (
    <Alert
      icon={icon}
      severity="error"
      sx={{ mb: 3 }}
      data-testid="error_message"
      tabIndex={-1}
      ref={errorSummaryRef}
      role="alert"
    >
      <AlertTitle data-testid="en_message">{displayTitle?.toString()}</AlertTitle>
      <List disablePadding sx={{ margin: "0 0 8px" }} data-testid="error_description">
        {Object.entries<string>(errorsList as unknown as Record<string, string>)
          .sort(([key1], [key2]) => {
            if (errorSortOrder.includes(key1) && errorSortOrder.includes(key2)) {
              return errorSortOrder.indexOf(key1) < errorSortOrder.indexOf(key2) ? -1 : 1;
            } else if (errorSortOrder.includes(key1)) {
              return -1;
            } else if (errorSortOrder.includes(key2)) {
              return 1;
            } else {
              return 0;
            }
          })
          .map(([key, value]) => {
            return (
              value &&
              key && (
                <ListItem disablePadding key={key} sx={{ padding: "6px 0 4px 4px" }}>
                  {renderError(value as BCerrorFields, key as unknown as BCfieldRef)}
                </ListItem>
              )
            );
          })}
      </List>
    </Alert>
  );
};

export default BCErrorSummary;
