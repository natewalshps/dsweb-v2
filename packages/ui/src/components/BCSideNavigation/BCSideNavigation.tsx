import React from "react";
import {
  List,
  ListItem,
  ListItemButton,
  Stack,
  Typography,
  listItemButtonClasses,
} from "@mui/material";
import LockOutlined from "@mui/icons-material/LockOutlined";
import clsx from "clsx";

import { BCUniversalGrid } from "../BCUniversalGrid";

import { BCSideNavigationProps } from "./types/BCSideNavigationProps";

export const BCSideNavigation: React.FC<BCSideNavigationProps> = (props) => {
  const {
    navigationItems,
    selectedTabIndex,
    navigationKeys,
    disabledSections,
    routingComponent,
    onNavigateToSection,
    alignment,
    selectedColor,
  } = props;

  return (
    <BCUniversalGrid container item sx={{ height: "100%" }} lg={4} component="nav">
      <List
        disablePadding
        className={clsx("sideNavigation-list", `sideNavigation-${alignment || "left"}`)}
      >
        {navigationKeys.map((itemKey, itemIndex) => {
          const isSelected = selectedTabIndex === itemIndex;
          const item = navigationItems[itemKey];
          return (
            <ListItem
              key={itemKey}
              disableGutters
              disablePadding
              className={clsx("sideNavigation-listItem")}
              sx={{ whiteSpace: "wrap" }}
            >
              {item && (
                <ListItemButton
                  onClick={() => {
                    onNavigateToSection(itemKey);
                  }}
                  selected={isSelected}
                  className={clsx("sideNavigation-listItemButton")}
                  disableRipple
                  disabled={disabledSections?.includes(itemIndex)}
                  component={routingComponent || "a"}
                  role="link"
                  aria-current={isSelected ? "page" : "false"}
                  data-testid={`${alignment || "left"}-nav-${itemKey}`}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    flexWrap: "nowrap",
                    alignItems: "flex-start",
                    p: "200px",
                    [`&.${listItemButtonClasses.selected}`]: {
                      borderLeftColor: `${selectedColor || "initial"} !important`,
                    },
                  }}
                >
                  <div>
                    <Stack direction="row" spacing={0.5}>
                      {disabledSections?.includes(itemIndex) && (
                        <LockOutlined
                          color="action"
                          data-testid={`${alignment || "left"}-nav-locked-icon-${itemKey}`}
                        />
                      )}
                      <Typography
                        variant="h2"
                        mb={0.5}
                        className={clsx(
                          "sideNavigation-title",
                          isSelected ? "sideNavigation-title-selected" : ""
                        )}
                        data-testid={`${alignment || "left"}-nav-titile-${itemKey}`}
                      >
                        {item.name}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      className={clsx("sideNavigation-description")}
                      data-testid={`${alignment || "left"}-nav-description-${itemKey}`}
                    >
                      {item.description}
                    </Typography>
                  </div>
                </ListItemButton>
              )}
            </ListItem>
          );
        })}
      </List>
    </BCUniversalGrid>
  );
};
