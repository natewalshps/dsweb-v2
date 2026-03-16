import { BCDivider } from "@components/BCDivider";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCDividerInListExample = () => {
  return (
    <BCBox sx={{ width: "100%", bgcolor: "background.paper" }}>
      <BCBox sx={{ p: 2 }}>
        <BCTypography variant="body1">List Item 1</BCTypography>
      </BCBox>
      <BCDivider />
      <BCBox sx={{ p: 2 }}>
        <BCTypography variant="body1">List Item 2</BCTypography>
      </BCBox>
      <BCDivider />
      <BCBox sx={{ p: 2 }}>
        <BCTypography variant="body1">List Item 3</BCTypography>
      </BCBox>
    </BCBox>
  );
};
