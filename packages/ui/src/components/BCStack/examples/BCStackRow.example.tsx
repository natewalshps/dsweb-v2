import { BCStack } from "@components/BCStack";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCStackRowExample = () => {
  return (
    <BCStack direction="row" spacing={2}>
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Item 3</BCTypography>
      </BCBox>
    </BCStack>
  );
};
