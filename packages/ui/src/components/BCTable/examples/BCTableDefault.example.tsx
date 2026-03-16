import { BCTable, BCColumn } from "../index";
import { Box } from "@mui/material";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const columns: BCColumn<User>[] = [
  { id: "id", header: "ID", field: "id", width: 80 },
  { id: "name", header: "Name", field: "name", isRowHeader: true },
  { id: "email", header: "Email", field: "email" },
  { id: "role", header: "Role", field: "role" },
  { id: "status", header: "Status", field: "status", align: "center" },
];

const rows: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "Active" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "User", status: "Inactive" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Editor", status: "Active" },
  { id: 5, name: "Charlie Wilson", email: "charlie@example.com", role: "User", status: "Pending" },
];

export const BCTableDefaultExample = () => {
  return (
    <Box sx={{ p: 3 }}>
      <BCTable<User>
        columns={columns}
        rows={rows}
        getRowId={(row) => row.id}
        variant="striped"
        bordered
        hover
        ariaLabel="User data table"
      />
    </Box>
  );
};
