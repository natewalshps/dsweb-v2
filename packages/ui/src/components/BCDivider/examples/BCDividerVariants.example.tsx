import { BCDivider } from "@components/BCDivider";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCDividerVariantsExample = () => {
  return (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="subtitle2" gutterBottom>
        Full Width (default)
      </BCTypography>
      <BCDivider />
      <BCTypography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
        Middle
      </BCTypography>
      <BCDivider variant="middle" />
      <BCTypography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
        Inset
      </BCTypography>
      <BCDivider variant="inset" />
    </BCBox>
  );
};
