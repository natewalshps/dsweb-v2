import { BCLink } from "@components/BCLink";
import { BCTypography } from "@components/BCTypography";
import { BCBreadcrumbs } from "@components/BCBreadcrumbs";

export const BCBreadcrumbsBasicExample = () => {
  return (
    <BCBreadcrumbs aria-label="breadcrumb">
      <BCLink underline="hover" color="inherit" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
        Home
      </BCLink>
      <BCLink
        underline="hover"
        color="inherit"
        href="/products"
        sx={{ fontSize: 14, fontWeight: 700 }}
      >
        Products
      </BCLink>
      <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
        Current Page
      </BCTypography>
    </BCBreadcrumbs>
  );
};
