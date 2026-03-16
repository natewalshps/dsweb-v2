import { BCAccordion, BCAccordionItem } from "../index";
import {
  Box,
  Typography,
  TextField,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

const richContentItems: BCAccordionItem[] = [
  {
    id: "form-panel",
    title: "User Settings",
    content: (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField label="Full Name" variant="outlined" size="small" fullWidth />
        <TextField label="Email Address" variant="outlined" size="small" fullWidth />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant="contained" size="small">
            Save Changes
          </Button>
          <Button variant="outlined" size="small">
            Cancel
          </Button>
        </Box>
      </Box>
    ),
  },
  {
    id: "tags-panel",
    title: "Categories & Tags",
    content: (
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        <Chip label="Healthcare" color="primary" />
        <Chip label="Insurance" color="secondary" />
        <Chip label="Claims" variant="outlined" />
        <Chip label="Pharmacy" variant="outlined" />
        <Chip label="Benefits" color="success" />
        <Chip label="Member Services" color="info" />
      </Box>
    ),
  },
  {
    id: "list-panel",
    title: "Recent Activity",
    content: (
      <List disablePadding>
        <ListItem>
          <ListItemText primary="Claim #12345 submitted" secondary="March 1, 2026 at 10:30 AM" />
        </ListItem>
        <Divider component="li" />
        <ListItem>
          <ListItemText primary="Coverage updated" secondary="February 28, 2026 at 3:15 PM" />
        </ListItem>
        <Divider component="li" />
        <ListItem>
          <ListItemText primary="New prescription added" secondary="February 27, 2026 at 9:00 AM" />
        </ListItem>
      </List>
    ),
  },
  {
    id: "nested-content",
    title: "Summary Details",
    content: (
      <Box>
        <Typography variant="subtitle2" gutterBottom>
          Account Overview
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Review your account details and recent transactions below.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 2,
            p: 2,
            bgcolor: "grey.50",
            borderRadius: 1,
          }}
        >
          <Box>
            <Typography variant="caption" color="text.secondary">
              Account Balance
            </Typography>
            <Typography variant="h6">$1,234.56</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Pending Claims
            </Typography>
            <Typography variant="h6">3</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Active Coverage
            </Typography>
            <Typography variant="h6">Medical + Dental</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Next Payment
            </Typography>
            <Typography variant="h6">Mar 15, 2026</Typography>
          </Box>
        </Box>
      </Box>
    ),
  },
];

export const BCAccordionRichContentExample = () => {
  return (
    <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2, maxWidth: 700 }}>
      <BCAccordion items={richContentItems} />
    </Box>
  );
};
