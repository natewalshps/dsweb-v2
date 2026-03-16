import { BCDivider } from "@components/BCDivider";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCDividerLightExample = () => {
  return (
    <BCBox sx={{ width: "100%", bgcolor: "grey.900", p: 3 }}>
      <BCTypography variant="body1" sx={{ color: "common.white" }} gutterBottom>
        Content with dark background
      </BCTypography>
      <BCDivider light />
      <BCTypography variant="body1" sx={{ color: "common.white", mt: 2 }}>
        Light divider for dark backgrounds
      </BCTypography>
    </BCBox>
  );
};
