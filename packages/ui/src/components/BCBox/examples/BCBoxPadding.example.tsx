import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxPaddingExample = () => {
  return (
    <BCBox sx={{ border: "1px dashed grey" }}>
      <BCBox sx={{ p: 4, bgcolor: "info.light", borderRadius: 1 }}>
        <BCTypography>Box with padding of 4 units</BCTypography>
      </BCBox>
    </BCBox>
  );
};
