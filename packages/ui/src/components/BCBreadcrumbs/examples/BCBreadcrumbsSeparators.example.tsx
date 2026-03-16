import { BCStack } from "@components/BCStack";
import { BCBreadcrumbs } from "@components/BCBreadcrumbs";
import { BCLink } from "@components/BCLink";
import { BCTypography } from "@components/BCTypography";

import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export const BCBreadcrumbsSeparatorsExample = () => {
  return (
    <BCStack spacing={3}>
      <BCBreadcrumbs aria-label="breadcrumb" separator="/">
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
          Slash Separator
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb" separator="-">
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
          Dash Separator
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb" separator=">">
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
          Arrow Separator
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs aria-label="breadcrumb" separator={<NavigateNextIcon fontSize="small" />}>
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
          Icon Separator
        </BCTypography>
      </BCBreadcrumbs>

      <BCBreadcrumbs
        aria-label="breadcrumb"
        separator={<ArrowForwardIosIcon sx={{ fontSize: 10 }} />}
      >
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
          Custom Icon Separator
        </BCTypography>
      </BCBreadcrumbs>
    </BCStack>
  );
};
