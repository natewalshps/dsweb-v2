import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { BCDrawerProps } from "./types/BCDrawerProps";
import { BCMUIDrawer } from "@extra/mui/BCMUIDrawer/BCMUIDrawer";
import { BCDivider } from "@components/BCDivider";
import { DrawerHeader, DrawerTitle, DrawerContent, CloseButton } from "./BCDrawer.styles";

export const BCDrawer: React.FC<BCDrawerProps> = ({
  dataTestId = "drawer",
  open,
  closeDrawer,
  title,
  titleAlign = "left",
  showDivider = true,
  children,
  anchor = "right",
  size = "medium",
  width,
}) => {
  const drawerSizes = {
    medium: "35vw",
    large: "49vw",
  };

  const drawerWidth = width || drawerSizes[size];

  return (
    <BCMUIDrawer
      anchor={anchor}
      open={open}
      onClose={closeDrawer}
      data-testid={dataTestId}
      slotProps={{
        paper: {
          sx: (theme) => ({
            width: anchor === "left" || anchor === "right" ? drawerWidth : "auto",
            height: anchor === "top" || anchor === "bottom" ? drawerWidth : "100vh",
            [theme.breakpoints.down("sm")]: {
              width: anchor === "left" || anchor === "right" ? "100vw" : "auto",
              height: anchor === "top" || anchor === "bottom" ? "100%" : "100vh",
            },
          }),
        },
      }}
    >
      <DrawerHeader data-testid={`${dataTestId}-header`} $titleAlign={titleAlign}>
        <DrawerTitle
          data-testid={`${dataTestId}-title`}
          align={titleAlign === "center" ? "center" : "left"}
        >
          {title}
        </DrawerTitle>
        <CloseButton
          onClick={closeDrawer}
          aria-label="Close drawer"
          data-testid={`${dataTestId}-close-button`}
        >
          <CloseIcon />
        </CloseButton>
      </DrawerHeader>
      {showDivider && <BCDivider />}
      <DrawerContent data-testid={`${dataTestId}-content`}>{children}</DrawerContent>
    </BCMUIDrawer>
  );
};

BCDrawer.displayName = "BCDrawer";

export default BCDrawer;
