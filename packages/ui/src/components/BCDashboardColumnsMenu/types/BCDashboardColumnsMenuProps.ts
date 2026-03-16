export type BCColumnsProps = {
  field: string;
  columnName: string;
  checked: boolean;
  disabled?: boolean | undefined;
};

export interface BCDashboardColumnsMenuProps {
  label?: string;
  dashboardColumns: BCColumnsProps[];
  onChange: (field: string, checked: boolean) => void;
  resetHandler: () => void;
}
