import { BCStack } from "@components/BCStack";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCStackAlignmentExample = () => {
  return (
    <BCStack
      direction="row"
      spacing={2}
      alignItems="center"
      justifyContent="space-between"
      sx={{ width: "100%", p: 2, bgcolor: "background.paper", borderRadius: 2 }}
    >
      <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Left</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Center</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 1, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Right</BCTypography>
      </BCBox>
    </BCStack>
  );
};
