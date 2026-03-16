import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxGridExample = () => {
  return (
    <BCBox
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 2,
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 2,
      }}
    >
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 3</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "warning.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 4</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "error.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 5</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "info.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 6</BCTypography>
      </BCBox>
    </BCBox>
  );
};
