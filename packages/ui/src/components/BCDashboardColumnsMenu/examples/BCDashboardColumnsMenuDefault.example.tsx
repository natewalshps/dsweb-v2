import React, { useState } from "react";
import { BCDashboardColumnsMenu } from "@components/BCDashboardColumnsMenu";
import { BCBox } from "@components/BCBox";

export const BCDashboardColumnsMenuDefaultExample: React.FC = () => {
  const dashboardColumns = [
    { field: "pa", columnName: "PA number", checked: true, disabled: true },
    { field: "status", columnName: "Status", checked: true, disabled: false },
    { field: "from", columnName: "From date", checked: true, disabled: false },
    { field: "thru", columnName: "Thru date", checked: true, disabled: false },
    { field: "type", columnName: "PA type", checked: true, disabled: false },
    { field: "ndc", columnName: "NDC/GPI/List ID", checked: true, disabled: false },
    { field: "desc", columnName: "Description", checked: true, disabled: false },
    { field: "reason", columnName: "Reason code", checked: true, disabled: false },
    { field: "ignore", columnName: "Ignore drug status", checked: true, disabled: false },
    { field: "agent", columnName: "Agent", checked: true, disabled: false },
    { field: "msc", columnName: "MSC", checked: false, disabled: false },
    { field: "otc", columnName: "OTC", checked: false, disabled: false },
    { field: "incident", columnName: "Incident", checked: false, disabled: false },
  ];

  const [columnConfigs, setColumnConfigs] = useState(dashboardColumns);
  // Helper to toggle a column's visibility in the state array
  const toggleColumn = (field: string, checked: boolean) => {
    setColumnConfigs((prev) =>
      prev.map((col) => (col.field === field ? { ...col, checked: checked } : col))
    );
  };

  return (
    <BCBox sx={{ height: 600 }}>
      <BCDashboardColumnsMenu
        label="Column Visibility"
        dashboardColumns={columnConfigs}
        onChange={(field: string, checked: boolean) => toggleColumn(field, checked)}
        resetHandler={() => setColumnConfigs(dashboardColumns)}
      />
    </BCBox>
  );
};
