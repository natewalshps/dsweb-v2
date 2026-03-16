import { Box, IconButton, Drawer, useTheme } from "@mui/material";
import * as React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

import { BCNavLink } from "../BCNavLink";

import { BCNavbarProps } from "./types/BCNavbarProps";

export const BCNavbar: React.FC<BCNavbarProps> = ({
  memberNavigation,
  activePath,
  routingComponent,
  color,
  close,
  menu,
  additionalDrawers,
}) => {
  const navLinks = memberNavigation?.navbar;
  const theme = useTheme();
  const [hamburgerMenuOpen, setHamburgerMenuOpen] = useState(false);
  const closeHamburgerMenu = () => {
    setHamburgerMenuOpen(false);
  };
  const colorTheme = color || theme.palette.primary.main;
  const iconClose = (close as React.ReactElement | undefined) ?? <CloseIcon />;
  const iconMenu = (menu as React.ReactElement | undefined) ?? <MenuIcon />;
  return (
    <>
      <Box data-testid="navbar-mobile" sx={{ display: { md: "none" }, alignSelf: "center" }}>
        {(navLinks || additionalDrawers) && (
          <>
            <IconButton
              data-testid="navbar icon"
              disableRipple
              onClick={() => {
                setHamburgerMenuOpen(!hamburgerMenuOpen);
              }}
              color="inherit"
              size="large"
            >
              {hamburgerMenuOpen ? iconClose : iconMenu}
            </IconButton>
            <Drawer
              open={hamburgerMenuOpen}
              onClose={closeHamburgerMenu}
              BackdropProps={{ invisible: true }}
              sx={{
                "& .MuiDrawer-paper": {
                  bgcolor: colorTheme,
                  minWidth: 375,
                  height: "auto",
                  maxHeight: "calc(100vh - 57px)",
                  top: 61,
                  overflowX: "hidden",
                  borderRadius: 0,
                },
              }}
            >
              <nav>
                {navLinks?.map((navItem) => (
                  <BCNavLink
                    routingComponent={routingComponent}
                    key={navItem.title}
                    active={
                      navItem.path === activePath ||
                      navItem.items?.map((link) => link.path).includes(activePath) ||
                      false
                    }
                    onNavigate={closeHamburgerMenu}
                    {...navItem}
                  />
                ))}
              </nav>
              {additionalDrawers}
            </Drawer>
          </>
        )}
      </Box>

      {navLinks && (
        <Box
          data-testid="navbar"
          sx={{
            display: { xs: "none", md: "block" },
            bgcolor: colorTheme,
            height: 50,
            width: "100%",
            position: "sticky",
            top: 0,
          }}
        >
          <Box
            sx={{ display: "flex", height: "100%", maxWidth: 1304, mx: "auto", px: 2 }}
            component="nav"
          >
            {navLinks.map((navItem) => (
              <BCNavLink
                routingComponent={routingComponent}
                key={navItem.title}
                active={
                  navItem.path === activePath ||
                  navItem.items?.map((link) => link.path).includes(activePath) ||
                  false
                }
                onNavigate={closeHamburgerMenu}
                {...navItem}
              />
            ))}
          </Box>
        </Box>
      )}
    </>
  );
};
