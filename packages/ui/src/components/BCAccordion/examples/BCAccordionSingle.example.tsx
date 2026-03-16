import { BCAccordion, BCAccordionItem } from "../index";
import { Box, Typography } from "@mui/material";

const sampleItems: BCAccordionItem[] = [
  {
    id: "single-1",
    title: "Section One",
    content: (
      <Typography>
        Only one section can be open at a time when <code>allowMultiple=false</code>.
      </Typography>
    ),
  },
  {
    id: "single-2",
    title: "Section Two",
    content: <Typography>Opening this section will automatically close Section One.</Typography>,
  },
  {
    id: "single-3",
    title: "Section Three",
    content: <Typography>This behaves like a traditional single-expand accordion.</Typography>,
  },
];

export const BCAccordionSingleExample = () => {
  return (
    <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2, maxWidth: 600 }}>
      <Typography variant="h6" gutterBottom>
        Single expand only
      </Typography>
      <BCAccordion items={sampleItems} allowMultiple={false} />
    </Box>
  );
};
