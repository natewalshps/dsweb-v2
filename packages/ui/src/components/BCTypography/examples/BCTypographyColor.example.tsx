import { BCTypography } from "@components/BCTypography";

export const BCTypographyColorExample = () => {
  return (
    <>
      <BCTypography color="primary" gutterBottom>
        Primary color text
      </BCTypography>
      <BCTypography color="secondary" gutterBottom>
        Secondary color text
      </BCTypography>
      <BCTypography color="error" gutterBottom>
        Error color text
      </BCTypography>
      <BCTypography color="success">Success color text</BCTypography>
    </>
  );
};
