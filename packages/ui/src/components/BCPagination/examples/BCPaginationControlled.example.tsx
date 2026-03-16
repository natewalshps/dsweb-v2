import { useState, ChangeEvent } from "react";
import { BCMUIPagination } from "@extra/mui/BCMUIPagination/BCMUIPagination";

export default function BCPaginationControlledExample() {
  const [page, setPage] = useState(1);

  const handleChange = (_event: ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return <BCMUIPagination count={10} page={page} onChange={handleChange} />;
}
