import { BCChip } from "@components/BCChip";

/* eslint-disable */
export const InformationalChipExample = (args: any) => {
  return (
    <BCChip
      {...args}
      sx={{
        padding: "8px 4px",
        borderRadius: "8px",
        fontWeight: 500,
        fontSize: "0.875rem",
        border: "none",
        backgroundColor: "#EBE8E1",
        color: "rgba(0,0,0,0.87)",
        "& .MuiChip-icon": { color: "rgba(0,0,0,0.87)" },
        "& .MuiChip-deleteIcon": { color: "rgba(0,0,0,0.87)" },
      }}
    />
  );
};
