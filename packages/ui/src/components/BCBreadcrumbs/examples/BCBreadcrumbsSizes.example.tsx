import { BCStack } from "@components/BCStack";
import { BCBreadcrumbs } from "@components/BCBreadcrumbs";
import { BCLink } from "@components/BCLink";
import { BCTypography } from "@components/BCTypography";

export const BCBreadcrumbsSizesExample = () => {
  return (
    <BCStack spacing={3}>
      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink
          underline="hover"
          color="inherit"
          href="/"
          sx={{ fontSize: "small", fontWeight: 700 }}
        >
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="inherit"
          href="/products"
          sx={{ fontSize: "small", fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography sx={{ fontSize: "small", fontWeight: 400 }} color="text.primary">
          Small Size
        </BCTypography>
      </BCBreadcrumbs>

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
          Medium Size (Default)
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink
          underline="hover"
          color="inherit"
          href="/"
          sx={{ fontSize: "large", fontWeight: 700 }}
        >
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="inherit"
          href="/products"
          sx={{ fontSize: "large", fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography sx={{ fontSize: "large", fontWeight: 400 }} color="text.primary">
          Large Size
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink
          underline="hover"
          color="inherit"
          href="/"
          sx={{ fontSize: "1.5rem", fontWeight: 700 }}
        >
          Home
        </BCLink>
        <BCLink
          underline="hover"
          color="inherit"
          href="/products"
          sx={{ fontSize: "1.5rem", fontWeight: 700 }}
        >
          Products
        </BCLink>
        <BCTypography sx={{ fontSize: "1.5rem", fontWeight: 400 }} color="text.primary">
          Custom Size
        </BCTypography>
      </BCBreadcrumbs>
    </BCStack>
  );
};
