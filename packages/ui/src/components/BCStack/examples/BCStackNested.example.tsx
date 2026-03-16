import { BCStack } from "@components/BCStack";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCStackNestedExample = () => {
  return (
    <BCStack spacing={3} sx={{ p: 2, bgcolor: "background.paper", borderRadius: 2 }}>
      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Horizontal Stack
        </BCTypography>
        <BCStack direction="row" spacing={2}>
          <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
            <BCTypography>A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
            <BCTypography>B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
            <BCTypography>C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>
      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Vertical Stack
        </BCTypography>
        <BCStack spacing={1}>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography>Item 1</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography>Item 2</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography>Item 3</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>
    </BCStack>
  );
};
