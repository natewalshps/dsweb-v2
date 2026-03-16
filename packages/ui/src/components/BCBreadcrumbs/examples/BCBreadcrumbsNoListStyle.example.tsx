import { BCBreadcrumbs } from "@components/BCBreadcrumbs";
import { BCLink } from "@components/BCLink";
import { BCTypography } from "@components/BCTypography";
import { BCBox } from "@components/BCBox";
import { BCStack } from "@components/BCStack";

import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export const BCBreadcrumbsNoListStyleExample = () => {
  return (
    <BCStack spacing={3}>
      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Default List Style
        </BCTypography>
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
            Current Page
          </BCTypography>
        </BCBreadcrumbs>
      </BCBox>

      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          List Style: None
        </BCTypography>
        <BCBreadcrumbs
          aria-label="breadcrumb"
          separator={<ArrowForwardIosIcon sx={{ fontSize: 10 }} />}
          sx={{
            "& ol": {
              listStyleType: "none",
            },
          }}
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
            No List Style
          </BCTypography>
        </BCBreadcrumbs>
      </BCBox>

      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Custom List Style with No Underline
        </BCTypography>
        <BCBreadcrumbs
          aria-label="breadcrumb"
          separator={<ArrowForwardIosIcon sx={{ fontSize: 10 }} />}
          sx={{
            "& ol": {
              listStyleType: "none",
            },
          }}
        >
          <BCLink underline="none" color="inherit" href="/" sx={{ fontSize: 14, fontWeight: 700 }}>
            Home
          </BCLink>
          <BCLink
            underline="none"
            color="inherit"
            href="/products"
            sx={{ fontSize: 14, fontWeight: 700 }}
          >
            Products
          </BCLink>
          <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
            No Underline Links
          </BCTypography>
        </BCBreadcrumbs>
      </BCBox>
    </BCStack>
  );
};
