import { Accordion as MUIAccordion, AccordionProps as MUIAccordionProps } from "@mui/material";

// Set this to hide arguments from controls in story.
type BCAccordionProps = Omit<
  MUIAccordionProps,
  | "defaultExpanded"
  | "onChange"
  | "TransitionComponent"
  | "TransitionProps"
  | "ref"
  | "component"
  | "expanded"
>;

export const BCMUIAccordion = ({ children, ...rest }: BCAccordionProps) => (
  <MUIAccordion {...rest}>{children}</MUIAccordion>
);
