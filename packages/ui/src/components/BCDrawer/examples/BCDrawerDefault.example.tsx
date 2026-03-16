import { BCDrawer, useBCDrawer } from "../index";
import { BCBox } from "@components/BCBox";
import { BCButton } from "@components/BCButton";

export const BCDrawerDefaultExample = () => {
  const { open, openDrawer, closeDrawer } = useBCDrawer();

  return (
    <BCBox sx={{ p: 3 }}>
      <BCButton onClick={openDrawer}>Open Drawer</BCButton>
      <BCDrawer open={open} closeDrawer={closeDrawer} title="Drawer Title">
        <BCBox>
          <p>This is the drawer content area.</p>
          <p>You can put any content here.</p>
        </BCBox>
      </BCDrawer>
    </BCBox>
  );
};
