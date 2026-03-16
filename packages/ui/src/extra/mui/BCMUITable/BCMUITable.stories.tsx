import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { BCMUITableContainer } from "./BCMUITableContainer/BCMUITableContainer";
import { BCMUITableHead } from "./BCMUITableHead/BCMUITableHead";
import { BCMUITableCell } from "../BCMUITableCell/BCMUITableCell";
import { BCMUITableRow } from "./BCMUITableRow/BCMUITableRow";
import { BCMUITableBody } from "./BCMUITableBody/BCMUITableBody";
import { BCMUIPaper } from "../BCMUIPaper/BCMUIPaper";

import { BCMUITable } from "./BCMUITable";
import { BCMUICollapse } from "../BCMUICollapse/BCMUICollapse";
import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

const meta: Meta<typeof BCMUITable> = {
  tags: ["autodocs"],
  title: "Material UI/Table",
  component: BCMUITable,
};

export default meta;
type Story = StoryObj<typeof BCMUITable>;

function createData(name: string, calories: number, fat: number, carbs: number, protein: number) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
];

/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-table/">found here.</a>
 */
export const Playground: Story = {
  args: {
    sx: { minWidth: 650 },
  },
  render: (args) => {
    return (
      <BCMUITableContainer component={BCMUIPaper}>
        <BCMUITable {...args} aria-label="simple table">
          <BCMUITableHead>
            <BCMUITableRow>
              <BCMUITableCell>Dessert (100g serving)</BCMUITableCell>
              <BCMUITableCell align="right">Calories</BCMUITableCell>
              <BCMUITableCell align="right">Fat&nbsp;(g)</BCMUITableCell>
              <BCMUITableCell align="right">Carbs&nbsp;(g)</BCMUITableCell>
              <BCMUITableCell align="right">Protein&nbsp;(g)</BCMUITableCell>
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
                <BCMUITableCell align="right">{row.calories}</BCMUITableCell>
                <BCMUITableCell align="right">{row.fat}</BCMUITableCell>
                <BCMUITableCell align="right">{row.carbs}</BCMUITableCell>
                <BCMUITableCell align="right">{row.protein}</BCMUITableCell>
              </BCMUITableRow>
            ))}
          </BCMUITableBody>
        </BCMUITable>
      </BCMUITableContainer>
    );
  },
};

const ExpandableRow = ({
  row,
}: {
  row: { name: string; calories: number; fat: number; carbs: number; protein: number };
}) => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <BCMUITableRow key={row.name} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <BCMUITableCell className="expandable-toggle">
          <BCMUIIconButton
            aria-label="expand row"
            size="small"
            onClick={() => {
              setOpen(!open);
            }}
            className={open ? "expanded" : ""}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </BCMUIIconButton>
        </BCMUITableCell>
        <BCMUITableCell component="th" scope="row">
          {row.name}
        </BCMUITableCell>
        <BCMUITableCell align="right">{row.calories}</BCMUITableCell>
        <BCMUITableCell align="right">{row.fat}</BCMUITableCell>
        <BCMUITableCell align="right">{row.carbs}</BCMUITableCell>
        <BCMUITableCell align="right">{row.protein}</BCMUITableCell>
      </BCMUITableRow>
      <BCMUITableRow
        className={open ? "expandable expanded" : "expandable"}
        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
        style={{ paddingBottom: 0, paddingTop: 0 }}
      >
        <BCMUITableCell
          style={open ? {} : { paddingBottom: 0, paddingTop: 0, border: 0 }}
          colSpan={6}
        >
          <BCMUICollapse in={open} timeout="auto" unmountOnExit>
            <BCMUIBox sx={{ margin: 1 }}>
              <BCMUITypography variant="h6" gutterBottom component="div">
                History
              </BCMUITypography>
              <BCMUITable size="small" aria-label="purchases">
                <BCMUITableHead>
                  <BCMUITableRow>
                    <BCMUITableCell>Date</BCMUITableCell>
                    <BCMUITableCell>Customer</BCMUITableCell>
                    <BCMUITableCell align="right">Amount</BCMUITableCell>
                    <BCMUITableCell align="right">Total price ($)</BCMUITableCell>
                  </BCMUITableRow>
                </BCMUITableHead>
                <BCMUITableBody>
                  <BCMUITableRow key="2020-01-05">
                    <BCMUITableCell component="th" scope="row">
                      2020-01-05
                    </BCMUITableCell>
                    <BCMUITableCell>Anonymous</BCMUITableCell>
                    <BCMUITableCell align="right">{1}</BCMUITableCell>
                    <BCMUITableCell align="right">{3.99}</BCMUITableCell>
                  </BCMUITableRow>
                </BCMUITableBody>
              </BCMUITable>
            </BCMUIBox>
          </BCMUICollapse>
        </BCMUITableCell>
      </BCMUITableRow>
    </>
  );
};

export const ExpandableTable: Story = {
  args: {
    sx: { minWidth: 650 },
  },
  render: (args) => {
    return (
      <BCMUITableContainer component={BCMUIPaper}>
        <BCMUITable {...args} aria-label="simple table" className="MuiTableExpandable-root">
          <BCMUITableHead>
            <BCMUITableRow>
              <BCMUITableCell className="spacer" />
              <BCMUITableCell>Dessert (100g serving)</BCMUITableCell>
              <BCMUITableCell align="right">Calories</BCMUITableCell>
              <BCMUITableCell align="right">Fat&nbsp;(g)</BCMUITableCell>
              <BCMUITableCell align="right">Carbs&nbsp;(g)</BCMUITableCell>
              <BCMUITableCell align="right">Protein&nbsp;(g)</BCMUITableCell>
            </BCMUITableRow>
          </BCMUITableHead>
          <BCMUITableBody>
            {rows.map((row) => (
              <ExpandableRow key={row.name} row={row} />
            ))}
          </BCMUITableBody>
        </BCMUITable>
      </BCMUITableContainer>
    );
  },
};
