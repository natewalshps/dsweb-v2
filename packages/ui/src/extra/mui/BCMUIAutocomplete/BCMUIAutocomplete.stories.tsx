import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

import { BCMUIInputAdornment } from "../BCMUIInputAdornment/BCMUIInputAdornment";
import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUITextField } from "../BCMUITextField/BCMUITextField";

import { BCMUIAutocomplete } from "./BCMUIAutocomplete";

const meta: Meta<typeof BCMUIAutocomplete> = {
  tags: ["autodocs"],
  title: "Material UI/Autocomplete",
  component: BCMUIAutocomplete,
};

export default meta;
type Story = StoryObj<typeof BCMUIAutocomplete>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-autocomplete/">found here.</a>
 */
const familyMembers = [
  "Alison Barnett",
  "Allison Barnett",
  "Amy Barnett",
  "Amy Patrick",
  "Calvin Haley",
  "Dexter Ryan",
  "Felix Patterson",
  "Frances Norris",
  "Jazlyn Pitts",
  "Jessie Simon",
  "Kaydence Holmes",
  "Killian Ford",
  "Kyan Lindsey",
  "Lamont Braun",
  "Lewis Graham",
  "Malachi Jacobson",
  "Mateo Gallagher",
  "Timothy Lynn",
];
export const Playground: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<string | null>("");
    const [inputValue, setInputValue] = useState("");
    return (
      <BCMUIAutocomplete
        {...args}
        id="someIdHere"
        options={familyMembers}
        value={value}
        onChange={(event: any, newValue: string | null) => {
          setValue(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        noOptionsText="No options found"
        renderInput={(params) => (
          <BCMUITextField
            {...params}
            variant="outlined"
            margin="normal"
            label="Member"
            onChange={(event) => {
              setValue(event.target.value);
            }}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <BCMUIInputAdornment position="end">
                  <BCMUIIconButton
                    onClick={() => {
                      setValue(null);
                    }}
                    aria-label="clear"
                    tabIndex={0}
                    color="secondary"
                    className="inputClearButton iconButtonGhost"
                  >
                    <CloseIcon titleAccess="clear" role="img" />
                  </BCMUIIconButton>
                  <BCMUIButton color="primary" variant="contained" size="small" aria-label="Search">
                    <SearchIcon fontSize="small" />
                  </BCMUIButton>
                </BCMUIInputAdornment>
              ),
            }}
          />
        )}
      />
    );
  },
};
