import { BCDivider } from "@components/BCDivider";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCDividerTextAlignmentExample = () => {
  return (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="body1" gutterBottom>
        Content above
      </BCTypography>
      <BCDivider textAlign="left">LEFT</BCDivider>
      <BCTypography variant="body2" sx={{ my: 2 }}>
        Some content
      </BCTypography>
      <BCDivider textAlign="center">CENTER</BCDivider>
      <BCTypography variant="body2" sx={{ my: 2 }}>
        Some content
      </BCTypography>
      <BCDivider textAlign="right">RIGHT</BCDivider>
      <BCTypography variant="body1" sx={{ mt: 2 }}>
        Content below
      </BCTypography>
    </BCBox>
  );
};
