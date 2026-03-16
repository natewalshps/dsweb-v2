import React, { useRef, useState, useEffect } from "react";
import {
  Backdrop,
  Typography,
  Stack,
  Divider,
  Button,
  Box,
  Link,
  Collapse,
  ListItem,
  Menu,
  MenuList,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

import { useMobile } from "../../hooks/useMobile";
import { useBreakpointChangeEffect } from "../../hooks/useBreakpointChangeEffect";
import { BCLogoutProps, BCUserDropdownLinkProps } from "./types/BCLogoutProps";

const BCDropdownSection: React.FC<BCUserDropdownLinkProps> = ({
  link,
  routingComponent,
  onNavigate,
}) => {
  return (
    <ListItem
      divider
      disableGutters
      sx={{ px: 3, py: 2, display: "block" }}
      role="menuitem"
      tabIndex={-1}
    >
      <Typography variant="body2" sx={{ mb: 1 }}>
        <strong>{link.value}</strong>
      </Typography>
      <Link
        component={routingComponent}
        target={link.target}
        onClick={onNavigate}
        href={link.url}
        data-testid="link_description"
      >
        {link.description}
      </Link>
    </ListItem>
  );
};

export const BCLogout: React.FC<BCLogoutProps> = ({
  userDropdownLinks,
  onSignOutClick,
  firstName,
  signOutText,
  routingComponent,
  onNavigate,
}) => {
  const isMobile = useMobile("md");
  const logoutPopoverAnchor = useRef(null);
  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);

  const [logoutDropdownOpen, setLogoutDropdownOpen] = useState(false);

  useEffect(() => {
    setAnchorElement(logoutPopoverAnchor.current);
  }, [logoutDropdownOpen]);

  function toggleLogoutDropdown() {
    setLogoutDropdownOpen((state) => !state);
  }

  useBreakpointChangeEffect(() => {
    setLogoutDropdownOpen(false);
  });

  const [expandedElement, setExpandedElement] = React.useState<null | HTMLElement>(null);
  const handleDropdownLinkToggle = (event: React.MouseEvent<HTMLElement>) => {
    if (expandedElement === null) {
      setExpandedElement(event.currentTarget);
    } else {
      setExpandedElement(null);
    }
  };

  return (
    <>
      {userDropdownLinks?.length === 0 && (
        <>
          {!isMobile && (
            <Stack
              direction="row"
              alignItems="center"
              divider={<Divider flexItem orientation="vertical" />}
              spacing={2}
              minWidth="max-content"
            >
              <Typography data-testid="userName">{firstName}</Typography>
              <Button
                variant="text"
                color="primary"
                onClick={onSignOutClick}
                data-testid="cta_mobile_signout_dropdown_btn"
              >
                {signOutText}
              </Button>
            </Stack>
          )}
          {isMobile && (
            <>
              <Box sx={{ bgcolor: "common.white", height: 54, alignItems: "center", p: 2 }}>
                <Typography sx={{ color: "primary.main" }}>
                  <strong>{firstName}</strong>
                </Typography>
              </Box>
              <Button
                onClick={onSignOutClick}
                sx={{
                  borderRadius: 0,
                  width: 375,
                }}
                data-testid="cta_signout_dropdown_btn"
              >
                {signOutText}
              </Button>
            </>
          )}
        </>
      )}
      {userDropdownLinks?.length > 0 && (
        <>
          {!isMobile && (
            <>
              {logoutDropdownOpen && <Backdrop open sx={{ top: 119, zIndex: 1200 }} />}
              <Button
                id="user-dropdown-button"
                data-testid="desktop-user-dropdown-button"
                variant="text"
                sx={{ "&:hover": { bgcolor: "transparent" } }}
                onClick={toggleLogoutDropdown}
                ref={logoutPopoverAnchor}
                endIcon={
                  <ExpandLessIcon
                    sx={{
                      color: "primary.main",
                      transition: "all 0.2s ease",
                      transform: `rotate(${logoutDropdownOpen ? 0 : "0.5turn"})`,
                    }}
                  />
                }
                aria-controls={logoutDropdownOpen ? "user-dropdown-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={logoutDropdownOpen ? "true" : undefined}
              >
                <Typography sx={{ color: "primary.main" }} component="span">
                  <strong>{firstName}</strong>
                </Typography>
              </Button>
              <Menu
                id="user-dropdown-menu"
                anchorEl={anchorElement}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                open={logoutDropdownOpen}
                data-testid="collapse-menu"
                onClose={toggleLogoutDropdown}
                PaperProps={{
                  elevation: 2,
                  sx: {
                    borderRadius: 0,
                    border: 0,
                    m: 0,
                    p: 0,
                    width: 316,
                  },
                }}
                MenuListProps={{
                  disablePadding: true,
                  "aria-labelledby": "user-dropdown-button",
                }}
              >
                {userDropdownLinks.map((link) => (
                  <BCDropdownSection
                    key={link.value}
                    link={link}
                    routingComponent={routingComponent}
                    onNavigate={toggleLogoutDropdown}
                  />
                ))}
                <Button
                  fullWidth
                  onClick={onSignOutClick}
                  sx={{
                    borderRadius: 0,
                    "&.MuiButtonBase-root": {
                      "&:after": {
                        top: 0,
                        bottom: 0,
                        left: 0,
                        right: 0,
                        outline: "2px solid white",
                      },
                    },
                  }}
                  data-testid="cta_signout_dropdown_btn"
                >
                  {signOutText}
                </Button>
              </Menu>
            </>
          )}
          {isMobile && (
            <>
              <Stack>
                <Button
                  id="user-dropdown-toggle"
                  data-testid="mobile-user-dropdown-button"
                  variant="text"
                  onClick={handleDropdownLinkToggle}
                  sx={{
                    "&.MuiButtonBase-root": {
                      "&:after": { top: 2, bottom: 2, left: 2, right: 2 },
                      p: 2,
                      bgcolor: "common.white",
                      borderRadius: 0,
                      justifyContent: "space-between",
                    },
                  }}
                  endIcon={
                    <ExpandLessIcon
                      sx={{
                        color: "primary.main",
                        transition: "all 0.2s ease",
                        transform: `rotate(${expandedElement ? 0 : "0.5turn"})`,
                      }}
                    />
                  }
                  aria-controls={expandedElement ? "user-dropdown-collapse" : undefined}
                  aria-haspopup="true"
                  aria-expanded={expandedElement ? "true" : undefined}
                >
                  <Typography sx={{ color: "primary.main" }} component="span">
                    <strong>{firstName}</strong>
                  </Typography>
                </Button>
                <Collapse
                  in={!!expandedElement}
                  unmountOnExit
                  sx={{ width: 375, backgroundColor: "common.white" }}
                >
                  <MenuList
                    disablePadding
                    aria-labelledby="user-dropdown-toggle"
                    id="user-dropdown-collapse"
                    data-testid="mobileMenuList"
                  >
                    {userDropdownLinks.map((link) => (
                      <BCDropdownSection
                        key={link.value}
                        link={link}
                        routingComponent={routingComponent}
                        onNavigate={onNavigate}
                      />
                    ))}
                  </MenuList>
                </Collapse>
              </Stack>
              <Button
                onClick={onSignOutClick}
                sx={{
                  borderRadius: 0,
                  width: 375,
                  "&.MuiButtonBase-root": {
                    "&:after": { top: 0, bottom: 0, left: 0, right: 0, outline: "2px solid white" },
                  },
                }}
                data-testid="mobileSignoutButton"
              >
                {signOutText}
              </Button>
            </>
          )}
        </>
      )}
    </>
  );
};
