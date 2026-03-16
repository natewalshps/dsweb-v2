import { BCButtonGroup } from "@components/BCButtonGroup";

export const BCButtonGroupBasicExample = () => {
  return (
    <BCButtonGroup
      buttons={[
        {
          id: "save",
          label: "Save",
          variant: "contained",
          color: "primary",
          onClick: () => {},
        },
        {
          id: "cancel",
          label: "Cancel",
          variant: "outlined",
          onClick: () => {},
        },
        {
          id: "delete",
          label: "Delete",
          variant: "outlined",
          color: "error",
          onClick: () => {},
        },
      ]}
      ariaLabel="Form actions"
      gapPx={16}
    />
  );
};
