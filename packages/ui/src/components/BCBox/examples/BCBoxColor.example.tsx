import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxColorExample = () => {
  return (
    <BCBox
      sx={{
        p: 3,
        bgcolor: "primary.main",
        color: "primary.contrastText",
        borderRadius: 2,
      }}
    >
      <BCTypography>Box with primary background color</BCTypography>
    </BCBox>
  );
};
