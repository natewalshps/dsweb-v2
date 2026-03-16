import { BCBox } from "@components/BCBox";
import { BCTabsNavigation } from "@components/BCTabsNavigation";
import {
  HashRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
  Navigate,
  Outlet,
} from "react-router-dom";
import React from "react";

const TabsNavigationWrapper = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { label: "Dashboard", path: "/" },
    { label: "Benefits", path: "/benefits" },
    { label: "Claims", path: "/claims" },
    { label: "Providers", path: "/providers" },
    { label: "Pharmacy", path: "/pharmacy" },
    { label: "Documents", path: "/documents" },
    { label: "Settings", path: "/settings" },
    { label: "Help", path: "/help" },
  ];

  const handleNavigate = (_: React.SyntheticEvent, value: string) => {
    navigate(value);
  };

  return (
    <>
      <BCBox sx={{ borderBottom: 1, borderColor: "divider" }}>
        <BCTabsNavigation
          currentValue={location.pathname}
          tabs={tabs}
          handleNavigate={handleNavigate}
        />
      </BCBox>
      <BCBox sx={{ p: 2 }}>
        <Outlet />
      </BCBox>
    </>
  );
};

export const BCTabsNavigationManyTabsExample = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<TabsNavigationWrapper />}>
          <Route index element={<div style={{ padding: "20px" }}>Dashboard Content</div>} />
          <Route
            path="benefits"
            element={<div style={{ padding: "20px" }}>Benefits Content</div>}
          />
          <Route path="claims" element={<div style={{ padding: "20px" }}>Claims Content</div>} />
          <Route
            path="providers"
            element={<div style={{ padding: "20px" }}>Providers Content</div>}
          />
          <Route
            path="pharmacy"
            element={<div style={{ padding: "20px" }}>Pharmacy Content</div>}
          />
          <Route
            path="documents"
            element={<div style={{ padding: "20px" }}>Documents Content</div>}
          />
          <Route
            path="settings"
            element={<div style={{ padding: "20px" }}>Settings Content</div>}
          />
          <Route path="help" element={<div style={{ padding: "20px" }}>Help Content</div>} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};
