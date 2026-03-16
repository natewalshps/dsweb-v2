import { BCTypography } from "@components/BCTypography";

export const BCTypographyAlignExample = () => {
  return (
    <div style={{ width: "400px" }}>
      <BCTypography align="left" gutterBottom>
        Left aligned text
      </BCTypography>
      <BCTypography align="center" gutterBottom>
        Center aligned text
      </BCTypography>
      <BCTypography align="right" gutterBottom>
        Right aligned text
      </BCTypography>
      <BCTypography align="justify">
        Justified text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </BCTypography>
    </div>
  );
};
