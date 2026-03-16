import React, { useState } from "react";
import { BCBox } from "@components/BCBox";
import { BCList } from "@components/BCList";
import { BCListItemButton } from "@components/BCListItemButton";
import { BCDashboardColumnsMenuProps } from "./types/BCDashboardColumnsMenuProps";
import {
  ViewColumnIcon,
  LockIcon,
  ColumnsButton,
  ColumnsButtonText,
  Popover,
  Paper,
  ListItem,
  ListItemIcon,
  Checkbox,
  ListItemText,
  ActionBox,
  ShowAllButton,
  ResetButton,
  ButtonTypography,
} from "./BCDashboardColumnsMenu.styles";

export const BCDashboardColumnsMenu: React.FC<BCDashboardColumnsMenuProps> = (
  props: BCDashboardColumnsMenuProps
) => {
  const { dashboardColumns, onChange, resetHandler } = props;

  // Update single switch state
  const handleToggle = (field: string, checked: boolean) => {
    onChange(field, checked);
  };

  // Update all switch states
  const handleShowAll = (showAll: boolean) => {
    dashboardColumns
      .filter((c) => !c.disabled)
      .forEach((c) => {
        onChange(c.field, showAll);
      });
    handleClose();
  };

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const open = Boolean(anchorEl);

  return (
    <BCBox>
      <ColumnsButton
        variant="outlined"
        onClick={handleClick}
        isOpen={open}
        endIcon={
          <BCBox>
            <ViewColumnIcon />
          </BCBox>
        }
      >
        <ColumnsButtonText variant="button">Columns</ColumnsButtonText>
      </ColumnsButton>

      <Popover
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          transition: {
            timeout: 300,
          },
        }}
      >
        <Paper elevation={3}>
          <BCList sx={{ width: "100%", bgcolor: "background.paper", py: 0 }}>
            {dashboardColumns.map((col) => {
              return (
                <ListItem
                  id={col.field}
                  key={col.field}
                  disablePadding
                  isDisabled={col.disabled}
                  secondaryAction={col.disabled && <LockIcon />}
                >
                  {/* Using BCListItemButton allows the whole row to be clickable, 
                      remove the onClick here if you ONLY want the checkbox to trigger it */}
                  <BCListItemButton
                    role={undefined}
                    onClick={() => handleToggle(col.field, !col.checked)}
                    dense
                    disabled={col.disabled}
                  >
                    <ListItemIcon>
                      <Checkbox
                        edge="start"
                        checked={col.checked}
                        tabIndex={-1}
                        disableRipple
                        size="small"
                        isDisabled={col.disabled}
                      />
                    </ListItemIcon>
                    <ListItemText primary={col.columnName} />
                  </BCListItemButton>
                </ListItem>
              );
            })}
          </BCList>

          <ActionBox>
            <ShowAllButton variant="outlined" onClick={() => handleShowAll(true)}>
              <ButtonTypography variant="button">Show all</ButtonTypography>
            </ShowAllButton>
            <ResetButton variant="text" onClick={() => resetHandler()}>
              <ButtonTypography variant="button">Reset to default</ButtonTypography>
            </ResetButton>
          </ActionBox>
        </Paper>
      </Popover>
    </BCBox>
  );
};

export default BCDashboardColumnsMenu;
