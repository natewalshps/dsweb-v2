import { BCDivider } from "@components/BCDivider";
import { BCTypography } from "@components/BCTypography";
import { BCStack } from "@components/BCStack";

export const BCDividerVerticalExample = () => {
  return (
    <BCStack direction="row" spacing={2} alignItems="center" sx={{ height: 100 }}>
      <BCTypography>Item 1</BCTypography>
      <BCDivider orientation="vertical" flexItem />
      <BCTypography>Item 2</BCTypography>
      <BCDivider orientation="vertical" flexItem />
      <BCTypography>Item 3</BCTypography>
    </BCStack>
  );
};
