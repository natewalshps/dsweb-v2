import * as React from "react";
import {
  BCDataGrid,
  type BCGridColDef,
  type BCGridColumnHeaderParams,
  type BCGridSortModel,
  type BCGridRenderCellParams,
  BCChip,
} from "@optum-mcp/bc-component-lib";
import { Box, Typography, SvgIcon, type SvgIconProps, Chip, type Theme } from "@mui/material";
import {
  Done as DoneIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
} from "@mui/icons-material";
import { useMemo, useState } from "react";

type Row = {
  id: number;
  status: "active" | "inactive" | "pending";
  validityPeriod: {
    from: string;
    to: string;
  };
  paNo: string;
  drugName: string;
  drugId: string;
  ndcOrGpi: string;
};

const rows: Row[] = [
  {
    id: 1,
    status: "active",
    validityPeriod: {
      from: "01/01/2024",
      to: "12/31/2024",
    },
    paNo: "PA123456",
    drugName: "Drug A",
    drugId: "D123",
    ndcOrGpi: "NDC12345",
  },
  {
    id: 2,
    status: "inactive",
    validityPeriod: {
      from: "02/01/2024",
      to: "11/30/2024",
    },
    paNo: "PA654321",
    drugName: "Drug B",
    drugId: "D456",
    ndcOrGpi: "GPI54321",
  },
  {
    id: 3,
    status: "pending",
    validityPeriod: {
      from: "03/01/2024",
      to: "10/31/2024",
    },
    paNo: "PA789012",
    drugName: "Drug C",
    drugId: "D789",
    ndcOrGpi: "NDC67890",
  },
  {
    id: 4,
    status: "active",
    validityPeriod: {
      from: "01/15/2024",
      to: "12/15/2024",
    },
    paNo: "PA345678",
    drugName: "Drug D",
    drugId: "D012",
    ndcOrGpi: "GPI09876",
  },
  {
    id: 5,
    status: "inactive",
    validityPeriod: {
      from: "02/15/2024",
      to: "11/15/2024",
    },
    paNo: "PA901234",
    drugName: "Drug E",
    drugId: "D345",
    ndcOrGpi: "NDC54321",
  },
  {
    id: 6,
    status: "pending",
    validityPeriod: {
      from: "03/15/2024",
      to: "10/15/2024",
    },
    paNo: "PA567890",
    drugName: "Drug F",
    drugId: "D678",
    ndcOrGpi: "GPI12345",
  },
  {
    id: 7,
    status: "active",
    validityPeriod: {
      from: "01/20/2024",
      to: "12/20/2024",
    },
    paNo: "PA234567",
    drugName: "Drug G",
    drugId: "D901",
    ndcOrGpi: "NDC67890",
  },
  {
    id: 8,
    status: "inactive",
    validityPeriod: {
      from: "02/20/2024",
      to: "11/20/2024",
    },
    paNo: "PA890123",
    drugName: "Drug H",
    drugId: "D234",
    ndcOrGpi: "GPI54321",
  },
  {
    id: 9,
    status: "pending",
    validityPeriod: {
      from: "03/20/2024",
      to: "10/20/2024",
    },
    paNo: "PA678901",
    drugName: "Drug I",
    drugId: "D567",
    ndcOrGpi: "NDC12345",
  },
  {
    id: 10,
    status: "active",
    validityPeriod: {
      from: "01/25/2024",
      to: "12/25/2024",
    },
    paNo: "PA456789",
    drugName: "Drug J",
    drugId: "D890",
    ndcOrGpi: "GPI09876",
  },
  {
    id: 11,
    status: "inactive",
    validityPeriod: {
      from: "02/25/2024",
      to: "11/25/2024",
    },
    paNo: "PA012345",
    drugName: "Drug K",
    drugId: "D1234",
    ndcOrGpi: "NDC54321",
  },
  {
    id: 12,
    status: "pending",
    validityPeriod: {
      from: "03/25/2024",
      to: "10/25/2024",
    },
    paNo: "PA789012",
    drugName: "Drug L",
    drugId: "D5678",
    ndcOrGpi: "GPI12345",
  },
];

const EditIcon: React.FC<SvgIconProps> = (props) => (
  <SvgIcon
    sx={{ fontSize: 18 }}
    color="primary"
    width="19"
    height="19"
    viewBox="0 0 19 19"
    fill="none"
    {...props}
  >
    <path
      d="M2 16.25H3.4L12.025 7.625L10.625 6.225L2 14.85V16.25ZM16.3 6.175L12.05 1.975L13.45 0.575C13.8333 0.191667 14.3043 0 14.863 0C15.421 0 15.8917 0.191667 16.275 0.575L17.675 1.975C18.0583 2.35833 18.2583 2.821 18.275 3.363C18.2917 3.90433 18.1083 4.36667 17.725 4.75L16.3 6.175ZM1 18.25C0.716667 18.25 0.479333 18.154 0.288 17.962C0.0960001 17.7707 0 17.5333 0 17.25V14.425C0 14.2917 0.025 14.1627 0.075 14.038C0.125 13.9127 0.2 13.8 0.3 13.7L10.6 3.4L14.85 7.65L4.55 17.95C4.45 18.05 4.33767 18.125 4.213 18.175C4.08767 18.225 3.95833 18.25 3.825 18.25H1ZM11.325 6.925L10.625 6.225L12.025 7.625L11.325 6.925Z"
      fill="#0C55B8"
    />
  </SvgIcon>
);

const ArrowUpIcon: React.FC<SvgIconProps & { active: boolean }> = ({
  active,
  onClick,
  ...props
}) => (
  <SvgIcon
    sx={{ fontSize: 10 }}
    color={active ? "primary" : "disabled"}
    onClick={onClick}
    width="11"
    height="10"
    viewBox="0 0 11 10"
    fill="none"
    {...props}
  >
    <path
      d="M1.00154 9.05664C0.224247 9.05664 -0.255866 8.20867 0.144049 7.54214L4.37786 0.485797C4.76626 -0.161542 5.70444 -0.161543 6.09284 0.485795L10.3267 7.54214C10.7266 8.20867 10.2465 9.05664 9.46916 9.05664H1.00154Z"
      fill={active ? "#0C55B8" : "#CBCCCD"}
    />
  </SvgIcon>
);

const ArrowDownIcon: React.FC<SvgIconProps & { active: boolean }> = ({
  active,
  onClick,
  ...props
}) => (
  <SvgIcon
    sx={{ fontSize: 10 }}
    color={active ? "primary" : "disabled"}
    onClick={onClick}
    width="11"
    height="10"
    viewBox="0 0 11 10"
    fill="none"
    {...props}
  >
    <path
      d="M1.00154 0C0.224247 0 -0.255866 0.847971 0.144049 1.5145L4.37786 8.57084C4.76626 9.21818 5.70444 9.21818 6.09284 8.57085L10.3267 1.5145C10.7266 0.847972 10.2465 0 9.46916 0H1.00154Z"
      fill={active ? "#0C55B8" : "#CBCCCD"}
    />
  </SvgIcon>
);

const statusToChip = (status: Row["status"]) => {
  switch (status) {
    case "active":
      return {
        label: "Active",
        color: "success" as const,
        variant: "filled" as const,
        style: { backgroundColor: "#E0F7DE", borderRadius: 4 },
        icon: <CheckCircleOutlineIcon style={{ color: "#066605" }} />,
      };
    case "inactive":
      return { label: "In active", color: "default" as const, variant: "outlined" as const };
    case "pending":
      return { label: "Pending", color: "warning" as const, variant: "filled" as const };
    default:
      return { label: String(status), color: "default" as const, variant: "outlined" as const };
  }
};

export const BCDataGridDefaultExample: React.FC = () => {
  const [sortModel, setSortModel] = React.useState<BCGridSortModel>([]);
  const columns: BCGridColDef[] = [
    {
      field: "status",
      headerName: "Status",
      width: 200,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: (params: BCGridColumnHeaderParams) => {
        // figure out current sort direction for this column
        const entry = sortModel.find((m: BCGridSortModel[number]) => m.field === params.field);
        const direction = entry?.sort; // 'asc' | 'desc' | undefined

        const handleToggleSort = (direction: "asc" | "desc" | undefined) => {
          setSortModel((prev: BCGridSortModel) => {
            // remove old entry for this field
            const others = prev.filter((m: BCGridSortModel[number]) => m.field !== params.field);
            return direction ? [...others, { field: params.field, sort: direction }] : others;
          });
        };

        // clicking the icon cycles sort -> asc -> desc -> none

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: 150,
              justifyContent: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: 18,
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              {params.colDef.headerName ?? params.field}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375, // 3px
                height: 25,
              }}
            >
              <ArrowUpIcon
                active={direction === "asc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("asc");
                }}
              />
              <ArrowDownIcon
                active={direction === "desc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("desc");
                }}
              />
            </Box>
          </Box>
        );
      },

      renderCell: (params: BCGridRenderCellParams<Row, Row["status"]>) => {
        const chip = statusToChip(params.value as Row["status"]);
        return (
          <Chip size="small" {...chip} style={{ ...chip?.style, color: "#19191A", border: 0 }} />
        );
      },
    },
    {
      field: "validityPeriod",
      headerName: "Validity Period",
      width: 180,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: (params: BCGridColumnHeaderParams) => {
        // figure out current sort direction for this column
        const entry = sortModel.find((m: BCGridSortModel[number]) => m.field === params.field);
        const direction = entry?.sort; // 'asc' | 'desc' | undefined

        const handleToggleSort = (direction: "asc" | "desc" | undefined) => {
          setSortModel((prev: BCGridSortModel) => {
            // remove old entry for this field
            const others = prev.filter((m: BCGridSortModel[number]) => m.field !== params.field);
            return direction ? [...others, { field: params.field, sort: direction }] : others;
          });
        };

        // clicking the icon cycles sort -> asc -> desc -> none

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: 150,
              justifyContent: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: 18,
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              {params.colDef.headerName ?? params.field}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375, // 3px
                height: 25,
              }}
            >
              <ArrowUpIcon
                active={direction === "asc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("asc");
                }}
              />
              <ArrowDownIcon
                active={direction === "desc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("desc");
                }}
              />
            </Box>
          </Box>
        );
      },
      renderCell: (params: BCGridRenderCellParams<Row, Row["validityPeriod"]>) => {
        return (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              height: "100%",
              justifyContent: "center",
            }}
          >
            <Typography variant="body2">{`${params.value?.from ?? ""} ${"-"} ${params.value?.to ?? ""}`}</Typography>
          </Box>
        );
      },
    },
    {
      field: "paNo",
      headerName: "PA Number",
      width: 150,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: (params: BCGridColumnHeaderParams) => {
        // figure out current sort direction for this column
        const entry = sortModel.find((m: BCGridSortModel[number]) => m.field === params.field);
        const direction = entry?.sort; // 'asc' | 'desc' | undefined

        const handleToggleSort = (direction: "asc" | "desc" | undefined) => {
          setSortModel((prev: BCGridSortModel) => {
            // remove old entry for this field
            const others = prev.filter((m: BCGridSortModel[number]) => m.field !== params.field);
            return direction ? [...others, { field: params.field, sort: direction }] : others;
          });
        };

        // clicking the icon cycles sort -> asc -> desc -> none

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: 150,
              justifyContent: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: 18,
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              {params.colDef.headerName ?? params.field}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375, // 3px
                height: 25,
              }}
            >
              <ArrowUpIcon
                active={direction === "asc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("asc");
                }}
              />
              <ArrowDownIcon
                active={direction === "desc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("desc");
                }}
              />
            </Box>
          </Box>
        );
      },
    },
    {
      field: "drugName",
      headerName: "Drug Name",
      width: 150,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: (params: BCGridColumnHeaderParams) => {
        // figure out current sort direction for this column
        const entry = sortModel.find((m: BCGridSortModel[number]) => m.field === params.field);
        const direction = entry?.sort; // 'asc' | 'desc' | undefined

        const handleToggleSort = (direction: "asc" | "desc" | undefined) => {
          setSortModel((prev: BCGridSortModel) => {
            // remove old entry for this field
            const others = prev.filter((m: BCGridSortModel[number]) => m.field !== params.field);
            return direction ? [...others, { field: params.field, sort: direction }] : others;
          });
        };

        // clicking the icon cycles sort -> asc -> desc -> none

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: 150,
              justifyContent: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: 18,
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              {params.colDef.headerName ?? params.field}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375, // 3px
                height: 25,
              }}
            >
              <ArrowUpIcon
                active={direction === "asc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("asc");
                }}
              />
              <ArrowDownIcon
                active={direction === "desc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("desc");
                }}
              />
            </Box>
          </Box>
        );
      },
    },
    {
      field: "drugId",
      headerName: "Drug ID",
      width: 150,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: (params: BCGridColumnHeaderParams) => {
        // figure out current sort direction for this column
        const entry = sortModel.find((m: BCGridSortModel[number]) => m.field === params.field);
        const direction = entry?.sort; // 'asc' | 'desc' | undefined

        const handleToggleSort = (direction: "asc" | "desc" | undefined) => {
          setSortModel((prev: BCGridSortModel) => {
            // remove old entry for this field
            const others = prev.filter((m: BCGridSortModel[number]) => m.field !== params.field);
            return direction ? [...others, { field: params.field, sort: direction }] : others;
          });
        };

        // clicking the icon cycles sort -> asc -> desc -> none

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: 150,
              justifyContent: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: 18,
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              {params.colDef.headerName ?? params.field}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375, // 3px
                height: 25,
              }}
            >
              <ArrowUpIcon
                active={direction === "asc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("asc");
                }}
              />
              <ArrowDownIcon
                active={direction === "desc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("desc");
                }}
              />
            </Box>
          </Box>
        );
      },
    },
    {
      field: "ndcOrGpi",
      headerName: "NDC/GPI/List IDD",
      width: 230,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: (params: BCGridColumnHeaderParams) => {
        // figure out current sort direction for this column
        const entry = sortModel.find((m: BCGridSortModel[number]) => m.field === params.field);
        const direction = entry?.sort; // 'asc' | 'desc' | undefined

        const handleToggleSort = (direction: "asc" | "desc" | undefined) => {
          setSortModel((prev: BCGridSortModel) => {
            // remove old entry for this field
            const others = prev.filter((m: BCGridSortModel[number]) => m.field !== params.field);
            return direction ? [...others, { field: params.field, sort: direction }] : others;
          });
        };

        // clicking the icon cycles sort -> asc -> desc -> none

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: 230,
              justifyContent: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: 18,
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              {params.colDef.headerName ?? params.field}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375, // 3px
                height: 25,
              }}
            >
              <ArrowUpIcon
                active={direction === "asc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("asc");
                }}
              />
              <ArrowDownIcon
                active={direction === "desc"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSort("desc");
                }}
              />
            </Box>
          </Box>
        );
      },
    },
    {
      field: "id",
      headerName: "",
      width: 100,
      align: "center",
      // hide the default MUI sort icon
      hideSortIcons: true,
      // keep it sortable
      sortable: true,
      filterable: false,
      disableColumnMenu: true,
      renderHeader: () => null,
      renderCell: (params: BCGridRenderCellParams<Row, Row["id"]>) => (
        <EditIcon
          onClick={() => {
            console.log("Edit action for row id:", params.value);
          }}
        />
      ),
    },
  ];
  const pageSizeOptions = [5, 10, 25, 50, 100];

  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: pageSizeOptions[0],
  });

  const [columnConfigs, setColumnConfigs] = useState<
    { field: string; label: string; checked: boolean }[]
  >([
    { field: "status", label: "Status", checked: true },
    { field: "validityPeriod", label: "Validity Period", checked: true },
    { field: "paNo", label: "PA Number", checked: true },
    { field: "drugName", label: "Drug Name", checked: true },
    { field: "drugId", label: "Drug ID", checked: true },
    { field: "ndcOrGpi", label: "NDC/GPI/List IDD", checked: true },
    { field: "id", label: "Actions", checked: true },
  ]);

  // 3. Derive the columnVisibilityModel from your array
  const visibilityModel = useMemo(() => {
    return columnConfigs.reduce(
      (acc, curr) => {
        acc[curr.field] = curr.checked;
        return acc;
      },
      {} as Record<string, boolean>
    );
  }, [columnConfigs]);

  return (
    <Box sx={{ height: 600, width: "100%" }}>
      <BCDataGrid
        sx={{
          border: 0,
          "--DataGrid-rowBorderWidth": "0px",
          "--DataGrid-rowBorderColor": "transparent",

          "& .MuiDataGrid-columnHeaders": {
            borderBottom: (theme: Theme) => `1px solid ${theme.palette.divider}`,
          },

          "& .MuiDataGrid-row": {
            backgroundColor: (theme: Theme) =>
              theme.palette.mode === "dark" ? theme.palette.grey[900] : theme.palette.grey[100],
            borderRadius: "12px",
            // Ensure radius is visible; the virtualized container can clip
            // so we apply radius via row and not cell.
            overflow: "hidden",
            // Optional hover
            transition: "background-color 120ms ease",

            cursor: "pointer",
          },

          "& .MuiDataGrid-row:hover": {
            backgroundColor: (theme: Theme) =>
              theme.palette.mode === "dark" ? theme.palette.grey[800] : theme.palette.grey[200],
          },

          "--DataGrid-cellPaddingX": "16px",
          "--DataGrid-cellPaddingY": "10px",

          "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
            outline: "none",
          },
          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": { outline: "none" },
          "& .MuiDataGrid-cell": { borderBottom: "none" },
          "& .MuiDataGrid-columnSeparator": { display: "none" },

          "& .MuiDataGrid-row:nth-of-type(odd)": {
            backgroundColor: "#FAFAFA",
          },
          "& .MuiDataGrid-row:nth-of-type(even)": {
            backgroundColor: "#FAFAFA",
          },
          "& .MuiDataGrid-footerContainer": {
            display: "none",
          },
        }}
        rootSx={{
          "& .BC-DataGrid-Heading": {
            "& .BC-DataGrid-left": {
              alignItems: "flex-end",
              "& .MuiFormControl-root": {
                "& .BC-TextInputField-custom-label": {
                  color: "#323334",
                  fontSize: 16,
                  fontWeight: 500,
                },
              },
            },
          },
        }}
        rows={rows}
        columns={columns}
        columnVisibilityModel={visibilityModel}
        onColumnVisibilityModelChange={(newModel: Record<string, boolean>) => {
          // Optional: Sync grid UI changes back to your array state
          const updatedConfigs = columnConfigs.map((col) => ({
            ...col,
            checked: newModel[col.field] ?? true,
          }));
          setColumnConfigs(updatedConfigs);
        }}
        // make sorting controlled so your icon reacts immediately
        sortModel={sortModel}
        onSortModelChange={setSortModel}
        disableColumnMenu
        disableAutosize
        disableRowSelectionOnClick
        disableVirtualization
        disableColumnResize
        disableRowSelectionExcludeModel
        disableColumnFilter
        getRowSpacing={() => ({
          top: 6,
          bottom: 6,
        })}
        rowHeight={57}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: pageSizeOptions[0],
              page: 0,
            },
          },
        }}
        pageSizeOptions={pageSizeOptions}
        hideFooterPagination={true}
        paginationModel={paginationModel}
        onPaginationModelChange={(paginationModel: unknown) => {
          setPaginationModel(
            paginationModel as {
              page: number;
              pageSize: number;
            }
          );
        }}
        onPageChange={(newPage: number) => {
          setPaginationModel((prev) => ({ ...prev, page: newPage }));
        }}
        onPageSizeChange={(newPageSize: number) => {
          setPaginationModel((prev) => ({ ...prev, pageSize: newPageSize }));
        }}
        tablePaginationProps={{
          labelTotal: "Total ",
          labelRowsPerPage: "Rows per page",
          style: { padding: 0 },
        }}
        searchFieldProps={{
          type: "search",
          placeholder: "Search table",
          className: "BCDataGrid-searchField",
        }}
        bcChips={
          <Box style={{ display: "flex", gap: 8, alignItems: "center", height: 40 }}>
            <BCChip
              label={
                <Typography variant="body1">
                  {"Active "}
                  <span
                    style={{
                      backgroundColor: "#002677",
                      color: "#FFFFFF",
                      borderRadius: "4px",
                      padding: "0 6px",
                    }}
                  >
                    8
                  </span>
                </Typography>
              }
              style={{ borderRadius: 30, backgroundColor: "#ECFAFC" }}
              icon={<DoneIcon />}
            ></BCChip>
            <BCChip
              label={
                <Typography variant="body1">
                  {"In Active "}
                  <span
                    style={{
                      backgroundColor: "#D9F6FA",
                      color: "#0C55B8",
                      borderRadius: "4px",
                      padding: "0 6px",
                    }}
                  >
                    24
                  </span>
                </Typography>
              }
              style={{ borderRadius: 30 }}
            />
          </Box>
        }
        startDatePickerProps={{
          label: "",
          isIconCalender: true,
          disablePast: false,
          format: "MM/DD/YYYY",
          customHelperText: "Enter valid date",
          slotProps: {
            textField: {
              sx: {
                width: "11.2rem",
                height: "2.5rem",
                ".MuiIconButton-root": {
                  margin: 0,
                  marginLeft: -1,
                  backgroundColor: "#3D3C38",
                  borderRadius: "0px",
                  borderTopRightRadius: "8px",
                  borderBottomRightRadius: "8px",
                  "&:hover": {
                    backgroundColor: "#3D3C38",
                  },
                  "& .MuiSvgIcon-root": {
                    color: "#FFFFFF",
                  },
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#3D3C38",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#3D3C38",
                },
                "& .MuiPickersOutlinedInput-root": {
                  padding: "0px",
                  borderRadius: "8px",
                  border: "1px solid #3D3C38",
                  "& .Mui-focused": {
                    borderColor: "#3D3C38",
                  },
                },
                "& .MuiPickersSectionList-root": {
                  color: "#3D3C38",
                  padding: "8.5px 10px",
                },
                "& .MuiFormHelperText-root.Mui-error": {
                  color: "#C40000", // Specific MUI red
                },
                // Targets the Border color when in error state
                "& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#C40000",
                },
              },
            },
            actionBar: {
              actions: ["clear", "cancel"],
              sx: {
                "& .MuiButton-root": {
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  height: "2.1rem",
                  backgroundColor: "#FFFFFF",
                  color: "#3D3C38",
                  padding: "7px 16px",
                  borderRadius: "90px",
                  border: "1px solid #3D3C38",
                  "&:hover": {
                    backgroundColor: "#3D3C38",
                    color: "#FFFFFF",
                  },
                },
                display: "flex",
                justifyContent: "end",
                padding: "0px 20px 20px 20px",
              },
            },
            day: {
              sx: {
                "&.MuiPickersDay-root": {
                  "&:hover": {
                    backgroundColor: "#F8F3E7", // Hover state for selected date
                    color: "#3D3C38", // Hover state text color
                  },
                },
                "&.MuiPickersDay-root.Mui-selected": {
                  backgroundColor: "#232220", // Your desired background color
                  color: "#FFFFFF", // Ensure text remains readable
                  "&:hover": {
                    backgroundColor: "#F8F3E7", // Hover state for selected date
                    color: "#3D3C38", // Hover state text color
                    border: "1px solid #3D3C38", // Hover state border
                  },
                },
                "&.MuiPickersDay-today": {
                  backgroundColor: "#F8F3E7", // Your desired background color
                  color: "#3D3C38", // Ensure text remains readable
                },
              },
            },
            desktopPaper: {
              sx: {
                "& .MuiDateCalendar-root": {
                  maxHeight: "22.25rem",
                  height: "18.75rem",
                },
                backgroundColor: "#FFFFFF",
                "& .MuiDayCalendar-slideTransition": {
                  minHeight: "12.5rem", // Default is usually around 200px-240px
                },
              },
            },
          },
        }}
        endDatePickerProps={{
          label: "",
          isIconCalender: true,
          disablePast: false,
          format: "MM/DD/YYYY",
          customHelperText: "Enter valid date",
          slotProps: {
            textField: {
              sx: {
                width: "11.2rem",
                height: "2.5rem",
                ".MuiIconButton-root": {
                  margin: 0,
                  marginLeft: -1,
                  backgroundColor: "#3D3C38",
                  borderRadius: "0px",
                  borderTopRightRadius: "8px",
                  borderBottomRightRadius: "8px",
                  "&:hover": {
                    backgroundColor: "#3D3C38",
                  },
                  "& .MuiSvgIcon-root": {
                    color: "#FFFFFF",
                  },
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#3D3C38",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#3D3C38",
                },
                "& .MuiPickersOutlinedInput-root": {
                  padding: "0px",
                  borderRadius: "8px",
                  border: "1px solid #3D3C38",
                  "& .Mui-focused": {
                    borderColor: "#3D3C38",
                  },
                },
                "& .MuiPickersSectionList-root": {
                  color: "#3D3C38",
                  padding: "8.5px 10px",
                },
                "& .MuiFormHelperText-root.Mui-error": {
                  color: "#C40000", // Specific MUI red
                },
                // Targets the Border color when in error state
                "& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#C40000",
                },
              },
            },
            actionBar: {
              actions: ["clear", "cancel"],
              sx: {
                "& .MuiButton-root": {
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  height: "2.1rem",
                  backgroundColor: "#FFFFFF",
                  color: "#3D3C38",
                  padding: "7px 16px",
                  borderRadius: "90px",
                  border: "1px solid #3D3C38",
                  "&:hover": {
                    backgroundColor: "#3D3C38",
                    color: "#FFFFFF",
                  },
                },
                display: "flex",
                justifyContent: "end",
                padding: "0px 20px 20px 20px",
              },
            },
            day: {
              sx: {
                "&.MuiPickersDay-root": {
                  "&:hover": {
                    backgroundColor: "#F8F3E7", // Hover state for selected date
                    color: "#3D3C38", // Hover state text color
                  },
                },
                "&.MuiPickersDay-root.Mui-selected": {
                  backgroundColor: "#232220", // Your desired background color
                  color: "#FFFFFF", // Ensure text remains readable
                  "&:hover": {
                    backgroundColor: "#F8F3E7", // Hover state for selected date
                    color: "#3D3C38", // Hover state text color
                    border: "1px solid #3D3C38", // Hover state border
                  },
                },
                "&.MuiPickersDay-today": {
                  backgroundColor: "#F8F3E7", // Your desired background color
                  color: "#3D3C38", // Ensure text remains readable
                },
              },
            },
            desktopPaper: {
              sx: {
                "& .MuiDateCalendar-root": {
                  maxHeight: "22.25rem",
                  height: "18.75rem",
                },
                backgroundColor: "#FFFFFF",
                "& .MuiDayCalendar-slideTransition": {
                  minHeight: "12.5rem", // Default is usually around 200px-240px
                },
              },
            },
          },
        }}
        colVisibilityIconButtonProps={{
          alignItems: "center",
          zIndex: 1300,
          backgroundColor: "#FFFFFF",
          width: "3rem",
          height: "3rem",
          borderRadius: "90px",
          border: "3px solid #73716A",
        }}
        listIconButtonStyle={{
          width: "1.5rem",
          height: "1.5rem",
          color: "#000000",
        }}
      />
    </Box>
  );
};
