import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIAccordionDetails } from "./BCMUIAccordionDetails/BCMUIAccordionDetails";
import { BCMUIAccordionSummary } from "./BCMUIAccordionSummary/BCMUIAccordionSummary";
import { BCMUIAccordionActions } from "./BCMUIAccordionActions/BCMUIAccordionActions";
import { BCMUIAccordion } from "./BCMUIAccordion";

const meta: Meta<typeof BCMUIAccordion> = {
  tags: ["autodocs"],
  title: "Material UI/Accordion",
  component: BCMUIAccordion,
};

export default meta;
type Story = StoryObj<typeof BCMUIAccordion>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-accordion/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIAccordionSummary
        key="summary"
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1a-content"
        id="panel1a-header"
      >
        <BCMUITypography>Accordion 1</BCMUITypography>
      </BCMUIAccordionSummary>,
      <BCMUIAccordionDetails key="details">
        <BCMUITypography>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex,
          sit amet blandit leo lobortis eget.
        </BCMUITypography>
      </BCMUIAccordionDetails>,
      <BCMUIAccordionActions key="actions">
        <BCMUIButton>Enroll Now</BCMUIButton>
      </BCMUIAccordionActions>,
    ],
  },
};
