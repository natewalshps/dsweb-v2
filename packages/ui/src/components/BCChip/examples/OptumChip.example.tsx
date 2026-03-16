import { BCChip } from "@components/BCChip";
import DoneIcon from "@mui/icons-material/Done";
import { Badge } from "@mui/material";
import { useState } from "react";

/* eslint-disable */
export const OptumChipExample = (args: any) => {
  const [active, setActive] = useState(false);
  const noop = () => undefined;

  return (
    <BCChip
      {...args}
      clickable
      icon={active ? <DoneIcon /> : undefined}
      label={active ? "Active" : "In-active"}
      variant="outlined"
      onClick={() => setActive((prev) => !prev)}
      sx={{
        color: active ? "primary.main" : "secondary.dark",
        backgroundColor: active ? "#E3F2FD" : "transparent",
        "& .MuiChip-icon": {
          color: "primary.main",
          fontSize: "1.25rem",
        },
        "& .MuiChip-deleteIcon": {
          color: "primary.main",
          fontSize: "1.25rem",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          marginRight: "4px",
        },
      }}
      deleteIcon={
        <Badge
          badgeContent={active ? 8 : 24}
          color="primary"
          sx={{
            "& .MuiBadge-badge": {
              position: "static",
              transform: "none",
              backgroundColor: active ? "primary.main" : "#E3F2FD",
              color: active ? "background.paper" : "primary.main",
              fontWeight: 600,
              fontSize: "0.75rem",
              borderRadius: "25%",
              marginRight: "8px",
              border: "none",
            },
          }}
        />
      }
      onDelete={noop}
    />
  );
};
