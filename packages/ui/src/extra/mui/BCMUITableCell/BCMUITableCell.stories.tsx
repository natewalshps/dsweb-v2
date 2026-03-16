import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUITableCell } from "./BCMUITableCell";
import { BCMUITableContainer } from "../BCMUITable/BCMUITableContainer/BCMUITableContainer";
import { BCMUITable } from "../BCMUITable/BCMUITable";
import { BCMUITableHead } from "../BCMUITable/BCMUITableHead/BCMUITableHead";
import { BCMUITableRow } from "../BCMUITable/BCMUITableRow/BCMUITableRow";
import { BCMUITableBody } from "../BCMUITable/BCMUITableBody/BCMUITableBody";
import { BCMUIPaper } from "../BCMUIPaper/BCMUIPaper";

const meta: Meta<typeof BCMUITableCell> = {
  tags: ["autodocs"],
  title: "Material UI/TableCell",
  component: BCMUITableCell,
};

export default meta;
type Story = StoryObj<typeof BCMUITableCell>;
function createData(name: string, calories: number, fat: number, carbs: number, protein: number) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
];

/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/table-cell/">found here.</a>
 */
export const Playground: Story = {
  args: {
    align: "right",
  },
  render: (args) => {
    return (
      <BCMUITableContainer component={BCMUIPaper}>
        <BCMUITable sx={{ minWidth: 650 }} aria-label="simple table">
          <BCMUITableHead>
            <BCMUITableRow>
              <BCMUITableCell>Dessert (100g serving)</BCMUITableCell>
              <BCMUITableCell align="right">Calories</BCMUITableCell>
            </BCMUITableRow>
          </BCMUITableHead>
          <BCMUITableBody>
            {rows.map((row) => (
              <BCMUITableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <BCMUITableCell component="th" scope="row">
                  {row.name}
                </BCMUITableCell>
                <BCMUITableCell {...args}>{row.calories}</BCMUITableCell>
              </BCMUITableRow>
            ))}
          </BCMUITableBody>
        </BCMUITable>
      </BCMUITableContainer>
    );
  },
};
