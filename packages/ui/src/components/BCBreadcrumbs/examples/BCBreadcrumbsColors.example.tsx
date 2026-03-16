import { BCTypography } from "@components/BCTypography";
import { BCLink } from "@components/BCLink";
import { BCStack } from "@components/BCStack";
import { BCBreadcrumbs } from "@components/BCBreadcrumbs";

export const BCBreadcrumbsColorsExample = () => {
  return (
    <BCStack spacing={3}>
      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink underline="hover" color="primary" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="primary"
          href="/products"
          sx={{ fontSize: 14, fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography color="primary" sx={{ fontSize: 14, fontWeight: 400 }}>
          Primary Color
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink underline="hover" color="secondary" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="secondary"
          href="/products"
          sx={{ fontSize: 14, fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography color="secondary" sx={{ fontSize: 14, fontWeight: 400 }}>
          Secondary Color
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink underline="hover" color="error" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="error"
          href="/products"
          sx={{ fontSize: 14, fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography color="error" sx={{ fontSize: 14, fontWeight: 400 }}>
          Error Color
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink underline="hover" color="success" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="success"
          href="/products"
          sx={{ fontSize: 14, fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography color="success" sx={{ fontSize: 14, fontWeight: 400 }}>
          Success Color
        </BCTypography>
      </BCBreadcrumbs>
    </BCStack>
  );
};
