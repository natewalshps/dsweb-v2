import React from "react";
import { Box, Button, Divider } from "@mui/material";

import { BCNavbar } from "@components/BCNavbar";
import { BCLogout, BCLogoutProps } from "@components/BCLogout";
import { BCUniversalGrid } from "@components/BCUniversalGrid";
import { BCHeaderProps } from "./types/BCHeaderProps";

export const BCHeader: React.FC<BCHeaderProps> = ({
  banner = null,
  content,
  memberNavigation,
  onLogout,
  firstName,
  activePath,
  routingComponent,
  dataTestId,
  navBarColor,
}) => {
  const { skipToText, skipToTag } = content.headerMain;
  const { signOutText } = content.headerMain.userDropdown;
  const { logo, logoAlt } = content.headerLogo;
  const { clientLogo, clientLogoAlt } = content?.clientLogo || {};
  const logoutProps: BCLogoutProps | undefined = onLogout && {
    userDropdownLinks: content.headerMain.userDropdown.userDropdownLinks,
    onSignOutClick: () => {
      onLogout();
    },
    firstName,
    signOutText,
    routingComponent,
  };
  const updatedDataTestId = dataTestId ? `${dataTestId}-` : "";
  return (
    <header>
      <Box
        data-testid={`${updatedDataTestId}mobile-container`}
        sx={{ display: { xs: "none", md: "block" } }}
      >
        <Button
          href={skipToTag}
          sx={{
            "&.MuiButton-root": { position: "absolute" },
            left: 5,
            transform: "translateY(-100%)",
            transition: "transform 0.3s",
            "&:focus": { transform: "translateY(0%)", top: 5 },
            zIndex: 1,
          }}
        >
          {skipToText}
        </Button>
        {banner}
        <Box
          justifyContent="space-between"
          alignItems="center"
          sx={{ display: "flex", height: 70, maxWidth: 1336, mx: "auto", px: 4 }}
        >
          <BCUniversalGrid container direction="row">
            <Box
              data-testid={`${updatedDataTestId}header-logo-mobile`}
              component="img"
              src={logo}
              sx={{ maxHeight: 43, maxWidth: 220, alignSelf: "center" }}
              alt={logoAlt}
            />
            {clientLogo && (
              <>
                <Divider orientation="vertical" aria-hidden flexItem sx={{ mx: 4 }} />
                <Box
                  data-testid={`${updatedDataTestId}client-logo-mobile`}
                  component="img"
                  src={clientLogo}
                  sx={{ maxHeight: 43, maxWidth: 220, alignSelf: "center" }}
                  alt={clientLogoAlt}
                />
              </>
            )}
          </BCUniversalGrid>
          {logoutProps && <BCLogout {...logoutProps} />}
        </Box>
      </Box>
      <Box
        data-testid={`${updatedDataTestId}container`}
        sx={{
          position: "sticky",
          top: 0,
          bgcolor: "common.white",
          zIndex: 1100,
          overflow: { xs: "auto", md: "visible" },
        }}
      >
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <BCNavbar
            routingComponent={routingComponent}
            memberNavigation={memberNavigation}
            additionalDrawers={logoutProps && <BCLogout {...logoutProps} />}
            activePath={activePath}
            color={navBarColor || undefined}
          />
        </Box>
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          {banner}
          <Box
            sx={{ display: "flex", width: "100%", height: 60, pt: 2, pl: 1, pb: 1, pr: 7, gap: 1 }}
          >
            <BCNavbar
              routingComponent={routingComponent}
              memberNavigation={memberNavigation}
              additionalDrawers={logoutProps && <BCLogout {...logoutProps} />}
              activePath={activePath}
              color={navBarColor || undefined}
            />
            <Box
              data-testid={`${updatedDataTestId}header-logo`}
              component="img"
              src={logo}
              sx={{ mx: "auto", maxHeight: 36, maxWidth: 304, alignSelf: "center" }}
              alt={logoAlt}
            />
          </Box>
          <Divider />
          {clientLogo && (
            <Box sx={{ height: 44, px: 2, pt: 1, display: "flex", justifyContent: "center" }}>
              <Box
                data-testid={`${updatedDataTestId}client-logo`}
                component="img"
                src={clientLogo}
                sx={{ maxHeight: 36, maxWidth: 304, alignSelf: "center" }}
                alt={clientLogoAlt}
              />
            </Box>
          )}
        </Box>
      </Box>
    </header>
  );
};

BCHeader.displayName = "BCHeader";
