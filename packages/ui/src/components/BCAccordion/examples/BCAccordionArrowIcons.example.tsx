import { BCAccordion, BCAccordionItem } from "../index";
import { Box, Typography } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const sampleItems: BCAccordionItem[] = [
  {
    id: "section-1",
    title: "First Section",
    content: <Typography>Content for the first section.</Typography>,
  },
  {
    id: "section-2",
    title: "Second Section",
    content: <Typography>Content for the second section.</Typography>,
  },
  {
    id: "section-3",
    title: "Third Section",
    content: <Typography>Content for the third section.</Typography>,
  },
];

export const BCAccordionArrowIconsExample = () => {
  return (
    <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2, maxWidth: 700 }}>
      <BCAccordion
        items={sampleItems}
        renderExpandIcon={(expanded) =>
          expanded ? (
            <KeyboardArrowDownIcon
              sx={(theme) => ({
                "&&": {
                  color: theme.palette.primary.dark,
                  fontSize: 24,
                  width: 24,
                  height: 24,
                },
              })}
            />
          ) : (
            <ArrowForwardIosIcon
              sx={(theme) => ({
                "&&": {
                  color: theme.palette.primary.dark,
                  fontSize: 24,
                  width: 24,
                  height: 24,
                },
              })}
            />
          )
        }
      />
    </Box>
  );
};
