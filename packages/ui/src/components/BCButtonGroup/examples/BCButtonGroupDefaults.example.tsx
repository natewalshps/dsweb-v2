import { BCButtonGroup } from "@components/BCButtonGroup";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";

export const BCButtonGroupDefaultsExample = () => {
  return (
    <BCBox sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <BCBox>
        <BCTypography variant="subtitle2" sx={{ mb: 1 }}>
          With Default Variant and Color
        </BCTypography>
        <BCButtonGroup
          buttons={[
            {
              id: "action1",
              label: "Action 1",
              onClick: () => {},
              // Will use defaultVariant and defaultColor
            },
            {
              id: "action2",
              label: "Action 2",
              onClick: () => {},
              // Will use defaultVariant and defaultColor
            },
            {
              id: "action3",
              label: "Action 3 (Override)",
              onClick: () => {},
              color: "error", // Override the default color
            },
          ]}
          ariaLabel="Actions with defaults"
          defaultVariant="outlined"
          defaultColor="secondary"
          gapPx={16}
        />
      </BCBox>

      <BCBox>
        <BCTypography variant="subtitle2" sx={{ mb: 1 }}>
          All Buttons Inherit Defaults
        </BCTypography>
        <BCButtonGroup
          buttons={[
            {
              id: "primary1",
              label: "Primary 1",
              onClick: () => {},
            },
            {
              id: "primary2",
              label: "Primary 2",
              onClick: () => {},
            },
            {
              id: "primary3",
              label: "Primary 3",
              onClick: () => {},
            },
          ]}
          ariaLabel="Primary buttons"
          defaultVariant="contained"
          defaultColor="primary"
          gapPx={12}
        />
      </BCBox>
    </BCBox>
  );
};
