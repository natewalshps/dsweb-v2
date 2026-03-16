import { BCTypography } from "@components/BCTypography";

export const BCTypographyGutterExample = () => {
  return (
    <>
      <BCTypography variant="h4" gutterBottom>
        Title with gutter
      </BCTypography>
      <BCTypography variant="body1">
        This paragraph has spacing above it because the title has gutterBottom set to true.
      </BCTypography>
    </>
  );
};
