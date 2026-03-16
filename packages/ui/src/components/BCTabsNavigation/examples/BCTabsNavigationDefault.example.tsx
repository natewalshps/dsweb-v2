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

const OverviewContent = () => (
  <div style={{ padding: "20px" }}>
    <h2>Overview</h2>
    <p>This is the overview tab content.</p>
  </div>
);

const FormularyContent = () => (
  <div style={{ padding: "20px" }}>
    <h2>Formulary & Prior Authorization</h2>
    <p>This is the formulary tab content.</p>
  </div>
);

const AnotherContent = () => (
  <div style={{ padding: "20px" }}>
    <h2>Another Example</h2>
    <p>This is another example tab content.</p>
  </div>
);

const TabsNavigationWrapper = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { label: "Overview", path: "/" },
    { label: "Formulary & Prior Authorization", path: "/formulary" },
    { label: "Another", path: "/another-example" },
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

export const BCTabsNavigationDefaultExample = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<TabsNavigationWrapper />}>
          <Route index element={<OverviewContent />} />
          <Route path="formulary" element={<FormularyContent />} />
          <Route path="another-example" element={<AnotherContent />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};
