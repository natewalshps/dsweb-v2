import { BCButtonGroup } from "@components/BCButtonGroup";
import SaveIcon from "@mui/icons-material/Save";
import EditIcon from "@mui/icons-material/Edit";
import ShareIcon from "@mui/icons-material/Share";

export const BCButtonGroupWithIconsExample = () => {
  return (
    <BCButtonGroup
      buttons={[
        {
          id: "edit",
          label: "Edit",
          variant: "contained",
          startIcon: <EditIcon />,
          onClick: () => {},
        },
        {
          id: "save",
          label: "Save",
          variant: "contained",
          color: "primary",
          startIcon: <SaveIcon />,
          onClick: () => {},
        },
        {
          id: "share",
          label: "Share",
          variant: "outlined",
          startIcon: <ShareIcon />,
          onClick: () => {},
        },
      ]}
      ariaLabel="Document actions"
      gapPx={12}
    />
  );
};
