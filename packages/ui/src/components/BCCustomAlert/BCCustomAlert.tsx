import React, { useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Button, IconButton, Link, Alert, AlertTitle, Typography, Stack } from "@mui/material";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import FlagIcon from "@mui/icons-material/Flag";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ChevronRight from "@mui/icons-material/ChevronRight";

import { useMobile } from "../../hooks";
import { BCCustomAlertActionsProps, BCCustomAlertProps } from "./types/BCCustomAlertProps";

const BCCustomAlertActions: React.FC<BCCustomAlertActionsProps> = (props) => {
  const {
    primaryButtonText,
    secondaryButtonText,
    linkButtonText,
    handlePrimaryButtonClick,
    handleSecondaryButtonClick,
    handleLinkButtonClick,
    href,
    primaryHref,
    secondaryHref,
    routingComponent,
  } = props;
  return (
    <>
      {primaryButtonText && (
        <Button
          LinkComponent={routingComponent}
          className="MuiAlert-customAction"
          onClick={() => {
            handlePrimaryButtonClick(primaryButtonText);
          }}
          size="small"
          href={primaryHref}
        >
          {primaryButtonText}
        </Button>
      )}
      {secondaryButtonText && (
        <Button
          LinkComponent={routingComponent}
          className="MuiAlert-customAction"
          onClick={() => {
            handleSecondaryButtonClick(secondaryButtonText);
          }}
          size="small"
          variant="outlined"
          href={secondaryHref}
        >
          {secondaryButtonText}
        </Button>
      )}
      {linkButtonText && (
        <Link
          className="MuiAlert-customAction is-bold has-icon"
          onClick={() => {
            handleLinkButtonClick(linkButtonText);
          }}
          href={href}
          variant="body2"
          sx={{ pl: { xs: 4, sm: 0 } }}
        >
          {linkButtonText} <ChevronRight />
        </Link>
      )}
    </>
  );
};

export const BCCustomAlert = React.forwardRef<HTMLDivElement, BCCustomAlertProps>((props, ref) => {
  const {
    severity,
    title,
    content,
    primaryButtonText,
    secondaryButtonText,
    linkButtonText,
    href,
    primaryHref,
    secondaryHref,
    forceMobileView,
    displayCloseBtn = false,
    onAnalyticsEvent,
    analyticsErrorData,
    showDefaultValues = false,
    uniqueKey = 0,
    dataTestIds,
    onClose,
    onPrimaryButtonClick,
    onSecondaryButtonClick,
    onLinkButtonClick,
    routingComponent,
    iconOverride,
    ...rest
  } = props;
  const isMobile = useMobile("sm");

  const mappingIcons = React.useMemo(() => {
    if (severity === "warning")
      return <WarningIcon aria-hidden={false} titleAccess="Warning. Attention required." />;
    if (severity === "error")
      return <ErrorIcon aria-hidden={false} titleAccess="Error occurred. Try again." />;
    if (severity === "info")
      return <FlagIcon aria-hidden={false} titleAccess="Important information" />;
    if (severity === "success")
      return <CheckCircleIcon aria-hidden={false} titleAccess="Action successful" />;
    else return "";
  }, [severity]);

  useEffect(() => {
    if (analyticsErrorData && onAnalyticsEvent) {
      onAnalyticsEvent({
        greenfield: {
          event: "func error",
          eventInfo: {
            error: analyticsErrorData,
          },
        },
      });
    }
    if (severity === "warning") {
      onAnalyticsEvent?.({
        greenfield: {
          event: "subpage track",
          eventInfo: {
            subpage: {
              contentSection: `inline alert - ${title?.toLowerCase()}`,
              customAttributes: {},
            },
          },
        },
      });
    }
  }, [analyticsErrorData, onAnalyticsEvent, severity, title]);

  function handleButtonClick(name: string) {
    onAnalyticsEvent?.({
      greenfield: {
        event: "link track",
        eventInfo: {
          link: {
            name: name.toLowerCase(),
            location: `inline alert - ${title?.toLowerCase()}`,
            type: "internal",
            destinationUrl: "",
          },
          subpage: {
            contentSection: `inline alert - ${title?.toLowerCase()}`,
            customAttributes: {},
          },
        },
      },
    });
  }
  function handlePrimaryButtonClick(primaryText: string) {
    handleButtonClick(primaryText);
    onPrimaryButtonClick?.();
  }
  function handleSecondaryButtonClick(secondaryText: string) {
    handleButtonClick(secondaryText);
    onSecondaryButtonClick?.();
  }
  function handleLinkButtonClick(linkText: string) {
    handleButtonClick(linkText);
    onLinkButtonClick?.();
  }

  const [open, setOpen] = React.useState(true);

  if (!open) {
    return null;
  }

  const updatedTitle = title || (showDefaultValues && "Unable to process");
  const updatedContent =
    content ||
    (showDefaultValues &&
      "If you continue to experience issues, call us at the number on the back of your member ID card.");

  const rightAlignCta =
    !forceMobileView &&
    ((!!primaryButtonText && !secondaryButtonText && !linkButtonText) ||
      (!primaryButtonText && !!secondaryButtonText && !linkButtonText) ||
      (!primaryButtonText && !secondaryButtonText && !!linkButtonText));

  const isButtonOrLinkPresent = !!primaryButtonText || !!secondaryButtonText || !!linkButtonText;

  return (
    <Alert
      action={
        <>
          {(rightAlignCta || isMobile) && isButtonOrLinkPresent && (
            <BCCustomAlertActions
              primaryButtonText={primaryButtonText}
              secondaryButtonText={secondaryButtonText}
              linkButtonText={linkButtonText}
              handlePrimaryButtonClick={handlePrimaryButtonClick}
              handleSecondaryButtonClick={handleSecondaryButtonClick}
              handleLinkButtonClick={handleLinkButtonClick}
              href={href}
              primaryHref={primaryHref}
              secondaryHref={secondaryHref}
              routingComponent={routingComponent}
            />
          )}
          {displayCloseBtn && (
            <IconButton
              className="MuiAlert-customClose iconButtonGhost"
              color="secondary"
              size="small"
              onClick={(event) => {
                setOpen(false);
                onClose?.(event);
              }}
            >
              <CloseIcon titleAccess="Close" />
            </IconButton>
          )}
        </>
      }
      icon={iconOverride || mappingIcons}
      onClose={(event) => {
        setOpen(false);
        onClose?.(event);
      }}
      severity={severity}
      ref={ref}
      {...rest}
      data-testid={dataTestIds?.customAlertDataTestId || `${uniqueKey}-custom-alert`}
      aria-label="alert"
      sx={{ p: 2 }}
    >
      {updatedTitle && (
        <AlertTitle
          id={dataTestIds?.customAlertDataTestId}
          data-testid={dataTestIds?.titleDataTestId || `${uniqueKey}-custom-alert-title`}
          role="alert"
        >
          <strong>{updatedTitle}</strong>
        </AlertTitle>
      )}
      {updatedContent && (
        <Typography
          data-testid={dataTestIds?.contentDataTestId || `${uniqueKey}-custom-alert-content`}
          dangerouslySetInnerHTML={{ __html: updatedContent }}
        />
      )}
      {isButtonOrLinkPresent && !rightAlignCta && !isMobile && (
        <Stack
          sx={{
            flexDirection: { xs: "column", sm: forceMobileView ? "column" : "row" },
            gap: 2,
            mt: 2,
            alignItems: forceMobileView ? "stretch" : "",
            width: { sm: forceMobileView ? "calc(100% + 32px)" : "" },
            mr: forceMobileView ? "-18px" : "",
            ml: forceMobileView ? "-32px" : "",
          }}
        >
          <BCCustomAlertActions
            primaryButtonText={primaryButtonText}
            secondaryButtonText={secondaryButtonText}
            linkButtonText={linkButtonText}
            handlePrimaryButtonClick={handlePrimaryButtonClick}
            handleSecondaryButtonClick={handleSecondaryButtonClick}
            handleLinkButtonClick={handleLinkButtonClick}
            href={href}
            primaryHref={primaryHref}
            secondaryHref={secondaryHref}
            routingComponent={routingComponent}
          />
        </Stack>
      )}
    </Alert>
  );
});

BCCustomAlert.displayName = "BCCustomAlert";
