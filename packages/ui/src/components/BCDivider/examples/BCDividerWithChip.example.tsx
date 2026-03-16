import { BCDivider } from "@components/BCDivider";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";
import { Chip } from "@mui/material";

export const BCDividerWithChipExample = () => {
  return (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="body1" gutterBottom>
        Content before
      </BCTypography>
      <BCDivider>
        <Chip label="CHIP" size="small" />
      </BCDivider>
      <BCTypography variant="body1" sx={{ mt: 2 }}>
        Content after
      </BCTypography>
    </BCBox>
  );
};
