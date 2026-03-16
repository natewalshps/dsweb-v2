import { BCAccordion, BCAccordionItem } from "../index";
import { Box, Typography } from "@mui/material";

const sampleItems: BCAccordionItem[] = [
  {
    id: "additional-claim-info",
    title: "Additional Claim Info",
    content: <Typography>Additional claim information details go here.</Typography>,
  },
  {
    id: "dur-conflicting-claims",
    title: "Drug utilization review (DUR) conflicting claims",
    content: <Typography>Drug utilization review conflicting claims details go here.</Typography>,
  },
  {
    id: "cms-prescription-drug-event",
    title: "CMS prescription drug event file",
    content: <Typography>CMS prescription drug event file details go here.</Typography>,
  },
];

export const BCAccordionDefaultExample = () => {
  return (
    <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2, maxWidth: 700 }}>
      <BCAccordion items={sampleItems} />
    </Box>
  );
};
