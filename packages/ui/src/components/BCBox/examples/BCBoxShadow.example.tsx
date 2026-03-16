import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCBoxShadowExample = () => {
  return (
    <BCBox
      sx={{
        p: 3,
        bgcolor: "background.paper",
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <BCTypography>Box with shadow</BCTypography>
    </BCBox>
  );
};
