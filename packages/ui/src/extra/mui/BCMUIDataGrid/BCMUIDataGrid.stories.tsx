import type { Meta, StoryObj } from "@storybook/react-vite";
import { GridColDef } from "@mui/x-data-grid";
import { BCMUIGrid } from "../BCMUIGrid/BCMUIGrid";
import { BCMUIDataGrid } from "./BCMUIDataGrid";

const meta: Meta<typeof BCMUIDataGrid> = {
  tags: ["autodocs"],
  title: "Material UI/DataGrid",
  component: BCMUIDataGrid,
};

export default meta;
type Story = StoryObj<typeof BCMUIDataGrid>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/transitions/#collapse">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: function render() {
    const columns: GridColDef[] = [
      { field: "medicationName", headerName: "Medication Name", flex: 1 },
      { field: "number", headerName: "Number", flex: 1 },
      { field: "status", headerName: "Status", flex: 1 },
      { field: "lastReconciled", headerName: "Last Reconciled", flex: 1, sortable: true },
      { field: "lastPublished", headerName: "Last Published", flex: 1, sortable: true },
    ];
    const rows = [
      {
        id: 1,
        medicationName: "Medication A",
        number: 43678,
        status: "Active",
        lastReconciled: "2023-01-15",
        lastPublished: "2023-01-10",
      },
      {
        id: 2,
        medicationName: "Medication B",
        number: 61804,
        status: "Inactive",
        lastReconciled: "2023-01-28",
        lastPublished: "2023-01-14",
      },
      {
        id: 3,
        medicationName: "Medication C",
        number: 19597,
        status: "Active",
        lastReconciled: "2023-03-15",
        lastPublished: "2023-03-10",
      },
      {
        id: 4,
        medicationName: "Medication D",
        number: 56259,
        status: "Active",
        lastReconciled: "2023-04-15",
        lastPublished: "2023-04-10",
      },
      {
        id: 5,
        medicationName: "Medication E",
        number: 69775,
        status: "Inactive",
        lastReconciled: "2023-05-15",
        lastPublished: "2023-05-10",
      },
    ];
    return (
      <BCMUIGrid container alignItems="center" justifyContent="center">
        <BCMUIGrid size={12}>
          <div style={{ height: "100%", width: "100%" }}>
            <BCMUIDataGrid rows={rows} columns={columns} />
          </div>
        </BCMUIGrid>
      </BCMUIGrid>
    );
  },
};
