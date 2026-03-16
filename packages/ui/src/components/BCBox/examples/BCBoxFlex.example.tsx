import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxFlexExample = () => {
  return (
    <BCBox
      sx={{
        display: "flex",
        gap: 2,
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 2,
      }}
    >
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Item 3</BCTypography>
      </BCBox>
    </BCBox>
  );
};
