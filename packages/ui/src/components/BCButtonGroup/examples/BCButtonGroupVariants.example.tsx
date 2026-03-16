import { BCButtonGroup } from "@components/BCButtonGroup";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCButtonGroupVariantsExample = () => {
  return (
    <BCBox sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <BCBox>
        <BCTypography variant="subtitle2" sx={{ mb: 1 }}>
          Contained Buttons
        </BCTypography>
        <BCButtonGroup
          buttons={[
            {
              id: "primary",
              label: "Primary",
              variant: "contained",
              color: "primary",
              onClick: () => {},
            },
            {
              id: "secondary",
              label: "Secondary",
              variant: "contained",
              color: "secondary",
              onClick: () => {},
            },
            {
              id: "success",
              label: "Success",
              variant: "contained",
              color: "success",
              onClick: () => {},
            },
          ]}
          ariaLabel="Contained button variants"
          gapPx={16}
        />
      </BCBox>

      <BCBox>
        <BCTypography variant="subtitle2" sx={{ mb: 1 }}>
          Outlined Buttons
        </BCTypography>
        <BCButtonGroup
          buttons={[
            {
              id: "info",
              label: "Info",
              variant: "outlined",
              color: "info",
              onClick: () => {},
            },
            {
              id: "warning",
              label: "Warning",
              variant: "outlined",
              color: "warning",
              onClick: () => {},
            },
            {
              id: "error",
              label: "Error",
              variant: "outlined",
              color: "error",
              onClick: () => {},
            },
          ]}
          ariaLabel="Outlined button variants"
          gapPx={16}
        />
      </BCBox>
    </BCBox>
  );
};
