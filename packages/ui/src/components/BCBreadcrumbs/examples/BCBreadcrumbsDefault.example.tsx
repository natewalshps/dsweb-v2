import { BCBox } from "@components/BCBox";
import { BCLink } from "@components/BCLink";
import { BCTypography } from "@components/BCTypography";
import { BCBreadcrumbs } from "@components/BCBreadcrumbs";
import { BCStack } from "@components/BCStack";

export const BCBreadcrumbsDefaultExample = () => {
  return (
    <BCStack spacing={3}>
      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Default Breadcrumbs (no props specified)
        </BCTypography>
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
      </BCBox>

      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Default separator (&quot;/&quot;) is used
        </BCTypography>
        <BCBreadcrumbs aria-label="breadcrumb">
          <BCLink underline="hover" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
            Dashboard
          </BCLink>
          <BCLink underline="hover" href="/settings" sx={{ fontSize: 14, fontWeight: 700 }}>
            Settings
          </BCLink>
          <BCLink underline="hover" href="/settings/profile" sx={{ fontSize: 14, fontWeight: 700 }}>
            Profile
          </BCLink>
          <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
            Edit
          </BCTypography>
        </BCBreadcrumbs>
      </BCBox>

      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Default color (inherit) and size (medium)
        </BCTypography>
        <BCBreadcrumbs aria-label="breadcrumb">
          <BCLink underline="hover" color="inherit" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
            Reports
          </BCLink>
          <BCLink
            underline="hover"
            color="inherit"
            href="/reports/annual"
            sx={{ fontSize: 14, fontWeight: 700 }}
          >
            Annual Reports
          </BCLink>
          <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
            2024
          </BCTypography>
        </BCBreadcrumbs>
      </BCBox>
    </BCStack>
  );
};
