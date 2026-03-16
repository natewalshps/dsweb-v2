import { BCStack } from "@components/BCStack";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";
import { BCDivider } from "@components/BCDivider";

export const BCStackDividerExample = () => {
  return (
    <BCStack divider={<BCDivider orientation="horizontal" flexItem />} spacing={2}>
      <BCBox>
        <BCTypography variant="h6">Section 1</BCTypography>
        <BCTypography variant="body2">Content for section 1</BCTypography>
      </BCBox>
      <BCBox>
        <BCTypography variant="h6">Section 2</BCTypography>
        <BCTypography variant="body2">Content for section 2</BCTypography>
      </BCBox>
      <BCBox>
        <BCTypography variant="h6">Section 3</BCTypography>
        <BCTypography variant="body2">Content for section 3</BCTypography>
      </BCBox>
    </BCStack>
  );
};
