import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxBorderExample = () => {
  return (
    <BCBox
      sx={{
        p: 2,
        border: 2,
        borderColor: "primary.main",
        borderRadius: 2,
      }}
    >
      <BCTypography>Box with border</BCTypography>
    </BCBox>
  );
};
