import { BCDivider } from "@components/BCDivider";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCDividerWithTextExample = () => {
  return (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="body1" gutterBottom>
        Content before divider
      </BCTypography>
      <BCDivider>CENTER</BCDivider>
      <BCTypography variant="body1" sx={{ mt: 2 }}>
        Content after divider
      </BCTypography>
    </BCBox>
  );
};
