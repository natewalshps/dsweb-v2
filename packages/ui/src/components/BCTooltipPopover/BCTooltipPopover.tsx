import React from "react";
import { ButtonBase, IconButton, Popover } from "@mui/material";
import HelpOutlineOutlined from "@mui/icons-material/HelpOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";

import { useMobile } from "../../hooks/useMobile";
import { BCUniversalGrid } from "../BCUniversalGrid";
import { BCTooltipPopoverProps } from "./types/BCTooltipPopoverProps";

export function BCgetSize(el: HTMLElement | null) {
  if (!el) {
    return {
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      offsetWithElementHeight: 0,
      offsetWithElementHeightFromTop: 0,
    };
  }

  const boundingClient = el.getBoundingClientRect();
  const height = document.body.scrollHeight - boundingClient.bottom;
  return {
    width: boundingClient.width,
    height: boundingClient.height,
    top: boundingClient.top,
    left: boundingClient.left,
    offsetWithElementHeightFromTop: boundingClient.top,
    offsetWithElementHeight: height < 40 ? boundingClient.bottom : height,
  };
}

export const BCTooltipPopover: React.FC<BCTooltipPopoverProps> = (props) => {
  const {
    anchorOrigin,
    icon,
    id,
    transformOrigin,
    isInlineWithLabel = false,
    placement,
    children,
    dataTestId = "popover-button",
    anchorEl,
    onClose: externalOnClose,
  } = props;

  // Internal anchor only used if no external anchor provided.
  const [internalAnchorEl, setInternalAnchorEl] = React.useState<HTMLElement | null>(null);
  const externalAnchorEl = anchorEl as HTMLElement | null;
  const [arrowPosition, setArrowPosition] = React.useState<{ left: number }>({ left: 0 });
  const isMobile = useMobile("sm");

  const resolvedAnchorEl = externalAnchorEl || internalAnchorEl;
  const open = Boolean(resolvedAnchorEl);
  const idWhenOpen = open ? id : undefined;

  function updateArrowPosition(el: HTMLElement | null) {
    if (!el) return;
    const { left } = BCgetSize(el);
    setArrowPosition({ left: left - 16 });
  }

  function handleClick(event: React.MouseEvent<HTMLElement>) {
    if (!externalAnchorEl) {
      setInternalAnchorEl(event.currentTarget);
      updateArrowPosition(event.currentTarget);
    }
  }

  function handleClose() {
    if (!externalAnchorEl) {
      setInternalAnchorEl(null);
    } else {
      externalOnClose?.({}, "backdropClick");
    }
  }

  // If external anchor changes, update arrow.
  React.useEffect(() => {
    if (externalAnchorEl) {
      updateArrowPosition(externalAnchorEl);
    }
  }, [externalAnchorEl]);

  return (
    <>
      <ButtonBase
        sx={{
          color: "primary.dark",
          ml: isInlineWithLabel ? 1 : 0,
          mb: isInlineWithLabel ? 0.5 : 0,
          borderRadius: "50%",
          "&:hover": { color: "primary.main" },
        }}
        disableRipple
        aria-describedby={idWhenOpen}
        onClick={handleClick}
        data-testid={`${dataTestId}-button-base`}
      >
        {icon || (
          <HelpOutlineOutlined
            fontSize="small"
            color="inherit"
            titleAccess="More Information"
            data-testid={`${dataTestId}-fallback-icon`}
          />
        )}
      </ButtonBase>

      <Popover
        role="tooltip"
        id={id}
        open={open}
        anchorEl={resolvedAnchorEl}
        onClose={handleClose}
        anchorOrigin={isMobile ? { vertical: -12, horizontal: "center" } : anchorOrigin}
        transformOrigin={isMobile ? { vertical: "bottom", horizontal: "center" } : transformOrigin}
        elevation={2}
        data-popper-placement={placement}
      >
        <div className="arrow" style={isMobile ? arrowPosition : {}} />
        <BCUniversalGrid
          container
          direction="row"
          flexWrap="nowrap"
          justifyContent="space-between"
          alignItems="center"
        >
          {children}
          <IconButton
            aria-label="close"
            color="secondary"
            className="iconButtonGhost iconButton-popoverClose"
            onClick={handleClose}
            data-testid={`${dataTestId}-button-close`}
            disableRipple
            size="small"
            autoFocus
          >
            <CloseIcon titleAccess="Close" />
          </IconButton>
        </BCUniversalGrid>
      </Popover>
    </>
  );
};
