import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import { BCMUITablePagination } from "./BCMUITablePagination";

const meta: Meta<typeof BCMUITablePagination> = {
  tags: ["autodocs"],
  title: "Material UI/TablePagination",
  component: BCMUITablePagination,
};

export default meta;
type Story = StoryObj<typeof BCMUITablePagination>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-pagination/#table-pagination">found here.</a>
 */
export const Playground: Story = {
  args: {
    component: "div",
    count: 100,
    page: 2,
    rowsPerPage: 10,
  },
  render: (args) => {
    const [{ rowsPerPage }, updateArgs] = useArgs();
    // const [page, setPage] = React.useState(2);
    // const [rowsPerPage, setRowsPerPage] = React.useState(10);

    // const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    //   setPage(newPage);
    // };

    // const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    //   setRowsPerPage(parseInt(event.target.value, 10));
    //   setPage(0);
    // };

    return (
      <BCMUITablePagination
        {...args}
        onPageChange={(event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
          updateArgs({ page: newPage });
        }}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          updateArgs({ rowsPerPage: parseInt(event.target.value, 10), page: 0 });
        }}
      />
    );
  },
};
