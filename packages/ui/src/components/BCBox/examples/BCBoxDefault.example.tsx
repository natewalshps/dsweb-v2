import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxDefaultExample = () => {
  return (
    <BCBox sx={{ p: 2, bgcolor: "background.paper" }}>
      <BCTypography>This is a basic Box component</BCTypography>
    </BCBox>
  );
};
