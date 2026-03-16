import { BCStack } from "@components/BCStack";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCStackResponsiveExample = () => {
  return (
    <BCStack
      direction={{ xs: "column", sm: "row" }}
      spacing={{ xs: 1, sm: 2, md: 4 }}
      sx={{ width: "100%" }}
    >
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Responsive Item 1</BCTypography>
        <BCTypography variant="body2">Stacks vertically on mobile</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Responsive Item 2</BCTypography>
        <BCTypography variant="body2">Stacks horizontally on desktop</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Responsive Item 3</BCTypography>
        <BCTypography variant="body2">Spacing adjusts per breakpoint</BCTypography>
      </BCBox>
    </BCStack>
  );
};
