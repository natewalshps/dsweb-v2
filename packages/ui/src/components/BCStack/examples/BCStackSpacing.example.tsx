import { BCStack } from "@components/BCStack";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCStackSpacingExample = () => {
  return (
    <BCStack spacing={3}>
      <BCBox>
        <BCTypography variant="subtitle2" gutterBottom>
          No Spacing (0)
        </BCTypography>
        <BCStack direction="row" spacing={0}>
          <BCBox sx={{ p: 1, bgcolor: "primary.light" }}>
            <BCTypography variant="body2">A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.main" }}>
            <BCTypography variant="body2">B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.dark" }}>
            <BCTypography variant="body2">C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>

      <BCBox>
        <BCTypography variant="subtitle2" gutterBottom>
          Small Spacing (1)
        </BCTypography>
        <BCStack direction="row" spacing={1}>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography variant="body2">A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.main", borderRadius: 1 }}>
            <BCTypography variant="body2">B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.dark", borderRadius: 1 }}>
            <BCTypography variant="body2">C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>

      <BCBox>
        <BCTypography variant="subtitle2" gutterBottom>
          Large Spacing (4)
        </BCTypography>
        <BCStack direction="row" spacing={4}>
          <BCBox sx={{ p: 1, bgcolor: "success.light", borderRadius: 1 }}>
            <BCTypography variant="body2">A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "success.main", borderRadius: 1 }}>
            <BCTypography variant="body2">B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "success.dark", borderRadius: 1 }}>
            <BCTypography variant="body2">C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>
    </BCStack>
  );
};
