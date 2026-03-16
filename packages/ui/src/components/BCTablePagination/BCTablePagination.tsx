import React, { MouseEvent } from "react";
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  styled,
  SvgIcon,
  SvgIconProps,
  Typography,
} from "@mui/material";
import clsx from "clsx";
import { BCTablePaginationProps } from "./types/BCTablePaginationProps";

const FirstPageIcon: React.FC<SvgIconProps & { fillcolor?: string }> = ({
  fillcolor,
  ...props
}) => {
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      {...props}
    >
      <path
        d="M5.25 13.5C5.0375 13.5 4.85938 13.4281 4.71563 13.2844C4.57188 13.1406 4.5 12.9625 4.5 12.75V5.25C4.5 5.0375 4.57188 4.85938 4.71563 4.71562C4.85938 4.57187 5.0375 4.5 5.25 4.5C5.4625 4.5 5.64063 4.57187 5.78438 4.71562C5.92813 4.85938 6 5.0375 6 5.25V12.75C6 12.9625 5.92813 13.1406 5.78438 13.2844C5.64063 13.4281 5.4625 13.5 5.25 13.5ZM10.35 9L13.275 11.925C13.4125 12.0625 13.4813 12.2375 13.4813 12.45C13.4813 12.6625 13.4125 12.8375 13.275 12.975C13.1375 13.1125 12.9625 13.1812 12.75 13.1812C12.5375 13.1812 12.3625 13.1125 12.225 12.975L8.775 9.525C8.7 9.45 8.64688 9.36875 8.61563 9.28125C8.58438 9.19375 8.56875 9.1 8.56875 9C8.56875 8.9 8.58438 8.80625 8.61563 8.71875C8.64688 8.63125 8.7 8.55 8.775 8.475L12.225 5.025C12.3625 4.8875 12.5375 4.81875 12.75 4.81875C12.9625 4.81875 13.1375 4.8875 13.275 5.025C13.4125 5.1625 13.4813 5.3375 13.4813 5.55C13.4813 5.7625 13.4125 5.9375 13.275 6.075L10.35 9Z"
        fill={fillcolor ?? "#B1B2B4"}
      />
    </SvgIcon>
  );
};

const PreviousPageIcon: React.FC<SvgIconProps & { fillcolor?: string }> = ({
  fillcolor,
  ...props
}) => {
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      {...props}
    >
      <path
        d="M8.09961 9.99984L11.0246 13.2498C11.1621 13.4026 11.2309 13.5971 11.2309 13.8332C11.2309 14.0693 11.1621 14.2637 11.0246 14.4165C10.8871 14.5693 10.7121 14.6457 10.4996 14.6457C10.2871 14.6457 10.1121 14.5693 9.97461 14.4165L6.52461 10.5832C6.44961 10.4998 6.39648 10.4096 6.36523 10.3123C6.33398 10.2151 6.31836 10.1109 6.31836 9.99984C6.31836 9.88873 6.33398 9.78456 6.36523 9.68734C6.39648 9.59012 6.44961 9.49984 6.52461 9.4165L9.97461 5.58317C10.1121 5.43039 10.2871 5.354 10.4996 5.354C10.7121 5.354 10.8871 5.43039 11.0246 5.58317C11.1621 5.73595 11.2309 5.93039 11.2309 6.1665C11.2309 6.40261 11.1621 6.59706 11.0246 6.74984L8.09961 9.99984Z"
        fill={fillcolor ?? "#B1B2B4"}
      />
    </SvgIcon>
  );
};

const LastPageIcon: React.FC<SvgIconProps & { fillcolor?: string }> = ({ fillcolor, ...props }) => {
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      {...props}
    >
      <path
        d="M7.65078 9L4.72578 6.075C4.58828 5.9375 4.51953 5.7625 4.51953 5.55C4.51953 5.3375 4.58828 5.1625 4.72578 5.025C4.86328 4.8875 5.03828 4.81875 5.25078 4.81875C5.46328 4.81875 5.63828 4.8875 5.77578 5.025L9.22578 8.475C9.30078 8.55 9.35391 8.63125 9.38516 8.71875C9.41641 8.80625 9.43203 8.9 9.43203 9C9.43203 9.1 9.41641 9.19375 9.38516 9.28125C9.35391 9.36875 9.30078 9.45 9.22578 9.525L5.77578 12.975C5.63828 13.1125 5.46328 13.1812 5.25078 13.1812C5.03828 13.1812 4.86328 13.1125 4.72578 12.975C4.58828 12.8375 4.51953 12.6625 4.51953 12.45C4.51953 12.2375 4.58828 12.0625 4.72578 11.925L7.65078 9ZM12.7508 4.5C12.9633 4.5 13.1414 4.57187 13.2852 4.71562C13.4289 4.85938 13.5008 5.0375 13.5008 5.25V12.75C13.5008 12.9625 13.4289 13.1406 13.2852 13.2844C13.1414 13.4281 12.9633 13.5 12.7508 13.5C12.5383 13.5 12.3602 13.4281 12.2164 13.2844C12.0727 13.1406 12.0008 12.9625 12.0008 12.75V5.25C12.0008 5.0375 12.0727 4.85938 12.2164 4.71562C12.3602 4.57187 12.5383 4.5 12.7508 4.5Z"
        fill={fillcolor ?? "#B1B2B4"}
      />
    </SvgIcon>
  );
};

const NextPageIcon: React.FC<SvgIconProps & { fillcolor?: string }> = ({ fillcolor, ...props }) => {
  return (
    <SvgIcon
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      {...props}
    >
      <path
        d="M9.44961 8.99961L6.52461 6.07461C6.38711 5.93711 6.31836 5.76211 6.31836 5.54961C6.31836 5.33711 6.38711 5.16211 6.52461 5.02461C6.66211 4.88711 6.83711 4.81836 7.04961 4.81836C7.26211 4.81836 7.43711 4.88711 7.57461 5.02461L11.0246 8.47461C11.0996 8.54961 11.1527 8.63086 11.184 8.71836C11.2152 8.80586 11.2309 8.89961 11.2309 8.99961C11.2309 9.09961 11.2152 9.19336 11.184 9.28086C11.1527 9.36836 11.0996 9.44961 11.0246 9.52461L7.57461 12.9746C7.43711 13.1121 7.26211 13.1809 7.04961 13.1809C6.83711 13.1809 6.66211 13.1121 6.52461 12.9746C6.38711 12.8371 6.31836 12.6621 6.31836 12.4496C6.31836 12.2371 6.38711 12.0621 6.52461 11.9246L9.44961 8.99961Z"
        fill={fillcolor ?? "#B1B2B4"}
      />
    </SvgIcon>
  );
};

const StyledBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "8px 16px",
  width: "100%",
  "&> .BS-TablePagination-leftSection": {
    display: "flex",
    gap: 8,
    alignItems: "center",
    height: 40,
    "&> .BS-TablePagination-divider": {
      alignSelf: "center",
      height: 28,
      marginTop: 0,
      verticalAlign: "middle",
    },
    "&> .BS-TablePagination-rowsPerPageLabel": {
      display: "flex",
      gap: 8,
      alignItems: "center",
    },
  },
  "&> .BS-TablePagination-rightSection": {
    display: "flex",
    alignItems: "center",
    gap: 2,
    "&> .BS-TablePagination-pageButtons": {
      display: "flex",
      gap: 8,
      alignItems: "center",
    },
  },
});

export const BCTablePagination = ({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [5, 10, 25, 50],
  showFirstButton = true,
  showLastButton = true,
  showRowsPerPageSelector = true,
  hasRowPerPageError = false,
  rowPerPageError,
  disabled = false,
  labelTotal = "Total",
  labelRowsPerPage = "Rows per page",
  labelDisplayedRows,
  sx,
  customIcons,
  style,
  classes,
  className,
  slotProps,
}: BCTablePaginationProps) => {
  const totalPages = Math.ceil(count / rowsPerPage);
  const isFirstPage = page === 0;
  const isLastPage = page >= totalPages - 1;
  const [openRowPerPageSelector, setOpenRowPerPageSelector] = React.useState(false);

  const handleOpenRowsPerPageSelector = () => {
    setOpenRowPerPageSelector(true);
  };

  const handleCloseRowsPerPageSelector = () => {
    setOpenRowPerPageSelector(false);
  };
  const handleFirstPageClick = (event: MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, 0);
  };

  const handlePreviousPageClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (page <= 0) {
      return;
    }
    onPageChange(event, page - 1);
  };

  const handleNextPageClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (page >= totalPages) {
      return;
    }
    onPageChange(event, page + 1);
  };

  const handleLastPageClick = (event: MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, totalPages - 1);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    onRowsPerPageChange?.(event);
  };

  const getDisplayedRowsLabel = () => {
    if (labelDisplayedRows) {
      const from = page * rowsPerPage + 1;
      const to = Math.min((page + 1) * rowsPerPage, count);
      return labelDisplayedRows({ from, to, count, page });
    }
    return `Page ${page + 1} of ${totalPages}`;
  };

  const FirstPageIconComponent = slotProps?.nextButton?.firstPageIcon ?? FirstPageIcon;
  const PreviousPageIconComponent = slotProps?.previousButton?.icon ?? PreviousPageIcon;
  const NextPageIconComponent = slotProps?.nextButton?.icon ?? NextPageIcon;
  const LastPageIconComponent = slotProps?.previousButton?.lastPageIcon ?? LastPageIcon;

  return (
    <StyledBox
      className={clsx(className, "BS-TablePagination-root", classes?.root ?? "")}
      sx={sx}
      style={style}
    >
      <Box className={"BS-TablePagination-leftSection"}>
        {slotProps?.totalLabel ?? (
          <Typography
            className={clsx(classes?.totalLabel ?? "", "BS-TablePagination-totalLabel")}
            variant="body1"
            component={"p"}
          >
            {labelTotal}
            <Typography
              variant="body1"
              component={"span"}
              className="BS-TablePagination-totalPagesCount"
            >
              {count}
            </Typography>
          </Typography>
        )}
        {count > rowsPerPage &&
          (slotProps?.divider ?? (
            <Divider
              orientation={"vertical"}
              variant="middle"
              flexItem
              className={clsx(classes?.divider ?? "", "BS-TablePagination-divider")}
            />
          ))}

        {showRowsPerPageSelector &&
          count > rowsPerPage &&
          (slotProps?.rowsPerPageLabel ?? (
            <Box
              className={clsx(
                classes?.rowsPerPageLabel ?? "",
                "BS-TablePagination-rowsPerPageLabel"
              )}
            >
              <Typography variant="body1" component={"span"}>
                {labelRowsPerPage}
              </Typography>
              <FormControl
                className="BS-TablePagination-rowsPerPage-formControl"
                error={hasRowPerPageError ?? false}
              >
                <Select
                  value={rowsPerPage}
                  onChange={handleRowsPerPageChange}
                  open={openRowPerPageSelector}
                  disabled={disabled}
                  onOpen={handleOpenRowsPerPageSelector}
                  onClose={handleCloseRowsPerPageSelector}
                  inputProps={{ "aria-label": labelRowsPerPage }}
                  IconComponent={
                    customIcons?.dropdown && typeof customIcons.dropdown === "function"
                      ? (iconProps) => {
                          const Icon = customIcons.dropdown as React.ElementType;
                          return (
                            <Icon
                              style={{
                                display: "inline-flex",
                                transition: "transform 0.2s",
                                transform: openRowPerPageSelector ? "rotate(180deg)" : "none",
                                ...iconProps.style,
                              }}
                              className={clsx(iconProps.className, {
                                "BC-TablePagination-dropdown-open": openRowPerPageSelector,
                              })}
                              {...iconProps}
                            />
                          );
                        }
                      : undefined
                  }
                  className="BS-TablePagination-rowsPerPage-select"
                >
                  {rowsPerPageOptions.map((option) => (
                    <MenuItem
                      className="BS-TablePagination-rowsPerPage-menuItem"
                      key={typeof option === "number" ? option : option.id}
                      value={typeof option === "number" ? option : option.value}
                    >
                      {typeof option === "number" ? option : (option.label ?? option.value)}
                    </MenuItem>
                  ))}
                </Select>
                {hasRowPerPageError && rowPerPageError ? (
                  <FormHelperText
                    error={true}
                    className="BS-TablePagination-rowsPerPage-formHelperText"
                  >
                    {rowPerPageError}
                  </FormHelperText>
                ) : null}
              </FormControl>
            </Box>
          ))}
      </Box>
      {count > rowsPerPage && (
        <Box className={"BS-TablePagination-rightSection"}>
          {showFirstButton && (
            <IconButton onClick={handleFirstPageClick} disabled={disabled || isFirstPage}>
              {
                <FirstPageIconComponent
                  fillcolor={disabled || isFirstPage ? "#E0E0E0" : "#0C55B8"}
                />
              }
            </IconButton>
          )}
          <Box className="BS-TablePagination-pageButtons">
            <Button
              variant="text"
              startIcon={
                <PreviousPageIconComponent
                  fillcolor={disabled || isFirstPage ? "#E0E0E0" : "#0C55B8"}
                />
              }
              disabled={disabled || isFirstPage}
              onClick={handlePreviousPageClick}
            >
              {slotProps?.previousButton?.label ?? "Previous"}
            </Button>
            <Typography variant="body1" component={"span"} className="BS-TablePagination-pageInfo">
              {getDisplayedRowsLabel()}
            </Typography>
            <Button
              variant="text"
              endIcon={
                <NextPageIconComponent fillcolor={disabled || isLastPage ? "#E0E0E0" : "#0C55B8"} />
              }
              onClick={handleNextPageClick}
              disabled={disabled || isLastPage}
            >
              {slotProps?.nextButton?.label ?? "Next"}
            </Button>
          </Box>
          {showLastButton && (
            <IconButton onClick={handleLastPageClick} disabled={disabled || isLastPage}>
              <LastPageIconComponent fillcolor={disabled || isLastPage ? "#E0E0E0" : "#0C55B8"} />
            </IconButton>
          )}
        </Box>
      )}
    </StyledBox>
  );
};
