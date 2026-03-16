import Accordion, { accordionClasses } from "@mui/material/Accordion";
import AccordionSummary, { accordionSummaryClasses } from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MuiExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { styled } from "@mui/material/styles";

/* ---------- Design tokens ---------- */
const BORDER_WIDTH = 0.5;
const PADDING_Y = 20;
const PADDING_X = 24;
const SHADOW = "0 1px 2px rgba(0,0,0,0.04), 0 4px 10px rgba(0,0,0,0.03)";
const SUMMARY_MIN_HEIGHT = 76;

/* ---------- Styled MUI primitives ---------- */
export const PillAccordion = styled(Accordion)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  backgroundColor: theme.palette.common.white,
  boxShadow: SHADOW,
  border: `${BORDER_WIDTH}px solid ${theme.palette.grey[200]}`,
  margin: 0,
  overflow: "hidden",
  position: "relative",
  "&::before": { display: "none" },
  "&:first-of-type": { borderRadius: theme.spacing(3) },
  "&:last-of-type": { borderRadius: theme.spacing(3) },
  [`&.${accordionClasses.expanded}`]: {
    margin: 0,
    zIndex: 1,
    borderTopColor: theme.palette.grey[200],
  },
}));

export const PillSummary = styled(AccordionSummary)(({ theme }) => ({
  padding: `${PADDING_Y}px ${PADDING_X}px`,
  minHeight: SUMMARY_MIN_HEIGHT,
  [`&.${accordionSummaryClasses.root}`]: { minHeight: SUMMARY_MIN_HEIGHT },
  [`&.${accordionSummaryClasses.expanded}`]: { minHeight: SUMMARY_MIN_HEIGHT },
  [`& .${accordionSummaryClasses.content}`]: { margin: 0 },
  [`& .${accordionSummaryClasses.content}.${accordionSummaryClasses.expanded}`]: {},
  [`& .${accordionSummaryClasses.expandIconWrapper}`]: {
    color: theme.palette.primary.dark,
  },
}));

export const PillDetails = styled(AccordionDetails)(({ theme }) => ({
  padding: `${PADDING_Y}px ${PADDING_X}px`,
  borderTop: `1px solid ${theme.palette.grey[200]}`,
  borderTopColor: theme.palette.grey[200],
}));

export const AccordionContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "32px",
});

export const ExpandIcon = styled(MuiExpandMoreIcon)(({ theme }) => ({
  "&&": {
    fontSize: "24px",
    width: "24px",
    height: "24px",
    transform: "rotate(0deg)",
    opacity: 1,
    color: theme.palette.primary.dark,
  },
}));

export const SummaryContentBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  width: "100%",
  justifyContent: "space-between",
  gap: 16,
});

export const TitleTypography = styled(Typography)(({ theme }) => ({
  "&&": {
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "23px",
    lineHeight: "120%",
    letterSpacing: "0px",
    color: theme.palette.text.primary,
  },
}));

export const AdornmentBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  marginRight: 8,
});
