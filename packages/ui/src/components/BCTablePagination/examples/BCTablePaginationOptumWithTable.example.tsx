import { MouseEvent, useMemo, useState } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import type { SelectChangeEvent } from "@mui/material";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

interface Member {
  id: number;
  name: string;
  memberId: string;
  plan: string;
  status: string;
}

const members: Member[] = Array.from({ length: 95 }, (_, i) => ({
  id: i + 1,
  name: `Member ${i + 1}`,
  memberId: `MBR${String(i + 1).padStart(6, "0")}`,
  plan: ["Gold", "Silver", "Bronze", "Platinum"][i % 4],
  status: i % 5 === 0 ? "Inactive" : "Active",
}));

export default function BCTablePaginationOptumWithTableExample() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (_event: MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const paginatedMembers = useMemo(() => {
    const start = page * rowsPerPage;
    return members.slice(start, start + rowsPerPage);
  }, [page, rowsPerPage]);

  return (
    <Box sx={{ width: "100%" }}>
      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Member ID</TableCell>
              <TableCell>Plan</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedMembers.map((member) => (
              <TableRow key={member.id}>
                <TableCell>{member.id}</TableCell>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.memberId}</TableCell>
                <TableCell>{member.plan}</TableCell>
                <TableCell>{member.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2 }}>
        <BCTablePagination
          count={members.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelTotal="Members"
          sx={{
            padding: "8px 0",
          }}
        />
      </Box>
    </Box>
  );
}
