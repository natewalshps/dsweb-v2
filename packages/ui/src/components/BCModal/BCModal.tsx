import React, { FC, PropsWithChildren } from "react";
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ErrorIcon from "@mui/icons-material/Error";

import { useMobile } from "@hooks/useMobile";
import { BCModalProps } from "./types/BCModalProps";

export const BCModal: FC<PropsWithChildren<BCModalProps>> = (props) => {
  const {
    "data-testid": dataTestId,
    "data-role": dataRole,
    open,
    alertMessage,
    header,
    image,
    children,
    primaryButtonText,
    secondaryButtonText,
    onModalClose,
    onPrimaryAction,
    onSecondaryAction,
    maxWidth,
    imageAlt,
    imageHeight,
    icon,
  } = props;
  const isMobile = useMobile("sm");
  const updatedDataTestId = dataTestId ? `${dataTestId}-` : "";

  const closeButtonEl = (
    <IconButton
      aria-label="Close"
      onClick={() => onModalClose?.()}
      autoFocus
      disableFocusRipple
      data-testid={`${updatedDataTestId}modal-close-button`}
      color="secondary"
      className="iconButtonGhost"
      size="small"
    >
      <CloseIcon />
    </IconButton>
  );

  return (
    <Dialog
      fullScreen={isMobile}
      open={open}
      maxWidth={maxWidth || "md"}
      aria-labelledby="skyline-dialog-title"
      aria-describedby="skyline-dialog-content"
      PaperProps={{
        "aria-modal": true,
      }}
      TransitionProps={{ role: "none" }}
      onClose={(_event: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === "escapeKeyDown") {
          onModalClose?.();
        }
      }}
      data-testid={`${updatedDataTestId}modal-component`}
    >
      {(image || alertMessage || icon) && onModalClose && (
        <Box alignSelf="flex-end">{closeButtonEl}</Box>
      )}

      {alertMessage && (
        <Alert icon={<ErrorIcon />} severity="error" sx={{ my: 2 }}>
          <AlertTitle data-testid={`${updatedDataTestId}modal-alert-message`}>
            {alertMessage}
          </AlertTitle>
        </Alert>
      )}
      {(image || icon) && (
        <Box
          sx={{
            textAlign: "center",
            m: "8px auto 24px auto",
            width: imageHeight,
            maxHeight: imageHeight,
          }}
        >
          {image && (
            <CardMedia
              component="img"
              alt={imageAlt}
              src={image}
              data-testid={`${updatedDataTestId}modal-image`}
            />
          )}
          {icon}
        </Box>
      )}
      {header && (
        <Box
          id="skyline-dialog-title"
          display="flex"
          flexDirection="row"
          flexWrap="nowrap"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{ mb: 3 }}
        >
          <Typography data-testid={`${updatedDataTestId}modal-header`} variant="h2" component="h2">
            {header}
          </Typography>
          {!image && !alertMessage && !icon && onModalClose && closeButtonEl}
        </Box>
      )}
      {children && (
        <DialogContent
          data-testid={`${updatedDataTestId}modal-content`}
          id="skyline-dialog-content"
        >
          {children}
        </DialogContent>
      )}
      {(primaryButtonText || secondaryButtonText) && (
        <DialogActions>
          <Stack direction={isMobile ? "column" : "row"} spacing={2} sx={{ width: "100%" }}>
            {primaryButtonText && (
              <Button
                data-testid={`${updatedDataTestId}modal-primary-button`}
                onClick={() => {
                  onPrimaryAction();
                }}
                fullWidth={isMobile}
                variant="contained"
                color="primary"
                data-role={dataRole}
              >
                {primaryButtonText}
              </Button>
            )}
            {secondaryButtonText && (
              <Button
                data-testid={`${updatedDataTestId}modal-secondary-button`}
                onClick={() => {
                  onSecondaryAction();
                }}
                fullWidth={isMobile}
                variant="contained"
                color="secondary"
                data-role={dataRole}
              >
                {secondaryButtonText}
              </Button>
            )}
          </Stack>
        </DialogActions>
      )}
    </Dialog>
  );
};
