import React, { useState } from "react";
import { BCBreadcrumbs } from "@components/BCBreadcrumbs";
import { BCLink } from "@components/BCLink";
import { BCTypography } from "@components/BCTypography";
import { BCBox } from "@components/BCBox";
import { BCAlert } from "@components/BCAlert";

export const BCBreadcrumbsNavigationExample = () => {
  const [currentPath, setCurrentPath] = useState<string>("/products");

  const handleNavigation = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setCurrentPath(path);
    // In a real application, you would use a router like react-router
    // Example: navigate(path);
    console.log(`Navigating to: ${path}`);
  };

  return (
    <BCBox>
      <BCAlert severity="info" sx={{ mb: 2 }}>
        Click on breadcrumb links to navigate. Current path: <strong>{currentPath}</strong>
      </BCAlert>

      <BCBreadcrumbs aria-label="breadcrumb">
        <BCLink
          underline="hover"
          color="inherit"
          href="/"
          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavigation(e, "/")}
          sx={{ fontSize: 14, fontWeight: 700 }}
        >
          Home
        </BCLink>

        {currentPath !== "/" && (
          <BCLink
            underline="hover"
            color="inherit"
            href="/products"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavigation(e, "/products")}
            sx={{ fontSize: 14, fontWeight: 700 }}
          >
            Products
          </BCLink>
        )}

        {currentPath.includes("/electronics") && (
          <BCLink
            underline="hover"
            color="inherit"
            href="/products/electronics"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
              handleNavigation(e, "/products/electronics")
            }
            sx={{ fontSize: 14, fontWeight: 700 }}
          >
            Electronics
          </BCLink>
        )}

        {currentPath === "/products/electronics/laptops" && (
          <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
            Laptops
          </BCTypography>
        )}

        {currentPath === "/products/electronics" && (
          <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
            Electronics
          </BCTypography>
        )}

        {currentPath === "/products" && (
          <BCTypography color="text.primary" sx={{ fontSize: 14, fontWeight: 400 }}>
            Products
          </BCTypography>
        )}
      </BCBreadcrumbs>

      <BCBox sx={{ mt: 3 }}>
        <BCTypography variant="body2" color="text.secondary">
          Try navigating:
        </BCTypography>
        <BCBox component="ul" sx={{ mt: 1 }}>
          <li>
            <BCLink
              href="/products/electronics/laptops"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                handleNavigation(e, "/products/electronics/laptops")
              }
            >
              Go to Laptops
            </BCLink>
          </li>
          <li>
            <BCLink
              href="/products/electronics"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                handleNavigation(e, "/products/electronics")
              }
            >
              Go to Electronics
            </BCLink>
          </li>
          <li>
            <BCLink
              href="/products"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavigation(e, "/products")}
            >
              Go to Products
            </BCLink>
          </li>
          <li>
            <BCLink
              href="/"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavigation(e, "/")}
            >
              Go to Home
            </BCLink>
          </li>
        </BCBox>
      </BCBox>
    </BCBox>
  );
};
