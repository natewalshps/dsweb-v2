import * as React from "react";
import {
  Stack,
  Typography,
  Link,
  Button,
  Menu,
  MenuItem,
  Collapse,
  MenuList,
  ListItem,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { useMobile } from "../../hooks/useMobile";
import { useBreakpointChangeEffect } from "../../hooks/useBreakpointChangeEffect";

import { BCNavLinkProps } from "./types/BCNavLinkProps";

// Helper function to get button styles
const getButtonStyles = (isOpen: boolean, isActive: boolean) => ({
  "&.MuiButtonBase-root": {
    "&:after": { top: 2, bottom: 2, left: 2, right: 2 },
    "&:hover": { textDecoration: "underline" },
    p: 2,
    bgcolor: isOpen || isActive ? "common.white" : "transparent",
    color: "common.white",
    borderRadius: 0,
    justifyContent: "space-between",
  },
});

// Helper function to get icon color
const getIconColor = (isOpen: boolean, isActive: boolean) =>
  isOpen || isActive ? "primary.main" : "common.white";

// Helper function to get expand icon styles
const getExpandIconStyles = (isOpen: boolean, isActive: boolean) => ({
  color: getIconColor(isOpen, isActive),
  transition: "all 0.2s ease",
  transform: `rotate(${isOpen ? 0 : "0.5turn"})`,
});

// Helper function to get typography color
const getTypographyColor = (isOpen: boolean, isActive: boolean) =>
  isOpen || isActive ? "primary.main" : "common.white";

export const BCNavLink: React.FC<BCNavLinkProps> = ({
  title,
  path,
  items,
  id,
  routingComponent,
  active,
  onNavigate,
  target,
}) => {
  const isMobile = useMobile("md");

  const [anchorMenuEl, setAnchorMenuEl] = React.useState<null | HTMLElement>(null);
  const closeMenu = () => {
    setAnchorMenuEl(null);
  };

  const [anchorCollapseEl, setAnchorCollapseEl] = React.useState<null | HTMLElement>(null);
  const toggleCollapse = (event: React.MouseEvent<HTMLElement>) => {
    if (anchorCollapseEl === null) {
      setAnchorCollapseEl(event.currentTarget);
    } else {
      setAnchorCollapseEl(null);
    }
  };

  useBreakpointChangeEffect(() => {
    setAnchorMenuEl(null);
  });

  const buttonId = `${title}_Button`;
  const menuId = `${title}_Submenu`;
  const toggleButtonId = `${title}_ToggleButton`;
  const toggleCollapseId = `${title}_ToggleCollapse`;

  if (items) {
    return (
      <>
        {!isMobile && (
          <>
            <Button
              variant="text"
              id={buttonId}
              onClick={(e) => {
                setAnchorMenuEl(e.currentTarget);
              }}
              sx={getButtonStyles(!!anchorMenuEl, active)}
              data-testid={`desktop-${id}`}
              endIcon={<ExpandLessIcon sx={getExpandIconStyles(!!anchorMenuEl, active)} />}
              aria-controls={anchorMenuEl ? menuId : undefined}
              aria-haspopup="true"
              aria-expanded={anchorMenuEl ? "true" : undefined}
            >
              <Typography
                variant="body2"
                component="span"
                sx={{
                  color: getTypographyColor(!!anchorMenuEl, active),
                  fontWeight: 500,
                }}
              >
                {title}
              </Typography>
            </Button>
            <Menu
              id={menuId}
              anchorEl={anchorMenuEl}
              keepMounted
              open={!!anchorMenuEl}
              onClose={closeMenu}
              data-testid={`menu-${anchorMenuEl ? "open" : "closed"}`}
              PaperProps={{
                elevation: 2,
                sx: {
                  borderRadius: 0,
                  border: 0,
                  m: 0,
                  p: 0,
                },
              }}
              MenuListProps={{
                "aria-labelledby": buttonId,
              }}
            >
              {items.map((item) => (
                <MenuItem
                  disableRipple
                  key={item.title}
                  sx={{ "&:hover": { bgcolor: "transparent" }, px: 2, py: 1 }}
                >
                  <Link
                    target={item.target}
                    component={routingComponent}
                    href={item.path}
                    onClick={closeMenu}
                    sx={{ width: "100%" }}
                    data-testid={`navbar-${item.id}`}
                  >
                    {item.title}
                  </Link>
                </MenuItem>
              ))}
            </Menu>
          </>
        )}
        {isMobile && (
          <Stack>
            <Button
              id={toggleButtonId}
              variant="text"
              onClick={toggleCollapse}
              sx={getButtonStyles(!!anchorCollapseEl, active)}
              data-testid={`mobile-${id}`}
              endIcon={<ExpandLessIcon sx={getExpandIconStyles(!!anchorCollapseEl, active)} />}
              aria-controls={anchorCollapseEl ? toggleCollapseId : undefined}
              aria-haspopup="true"
              aria-expanded={anchorCollapseEl ? "true" : undefined}
            >
              <Typography
                component="span"
                sx={{ color: getTypographyColor(!!anchorCollapseEl, active) }}
              >
                <strong>{title}</strong>
              </Typography>
            </Button>
            <Collapse in={!!anchorCollapseEl} unmountOnExit data-testid={`menu-content-${id}`}>
              <MenuList
                disablePadding
                aria-labelledby={toggleButtonId}
                id={toggleCollapseId}
                sx={{ backgroundColor: "common.white" }}
              >
                {items.map((item) => (
                  <ListItem
                    key={item.title}
                    disableGutters
                    disablePadding
                    role="menuitem"
                    tabIndex={-1}
                  >
                    <Link
                      target={item.target}
                      component={routingComponent}
                      key={item.title}
                      href={item.path}
                      onClick={onNavigate}
                      sx={{ width: "100%", px: 2, py: 1.5 }}
                      data-testid={`navbar-${item.id}`}
                    >
                      {item.title}
                    </Link>
                  </ListItem>
                ))}
              </MenuList>
            </Collapse>
          </Stack>
        )}
      </>
    );
  } else {
    return (
      <Link
        target={target}
        component={routingComponent}
        href={path}
        onClick={onNavigate}
        sx={{
          display: "flex",
          alignItems: "center",
          textAlign: { xs: "left", md: "center" },
          fontSize: { xs: 16, md: 14.22 },
          fontWeight: { xs: 700, md: 500 },
          minWidth: 60,
          "&.MuiLink-root": {
            p: 2,
            color: active ? "primary.main" : "common.white",
            bgcolor: active ? "common.white" : "transparent",
            outlineOffset: -2,
            "&:hover": { color: active ? "primary.main" : "common.white" },
          },
        }}
        data-testid={`navbar-${id}`}
      >
        {title}
      </Link>
    );
  }
};
