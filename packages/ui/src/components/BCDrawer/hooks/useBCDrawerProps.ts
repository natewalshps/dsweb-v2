export interface UseBCDrawerReturn {
  /**
   * Whether the drawer is currently open
   */
  open: boolean;
  /**
   * Function to open the drawer
   */
  openDrawer: () => void;
  /**
   * Function to close the drawer
   */
  closeDrawer: () => void;
  /**
   * Function to toggle the drawer state
   */
  toggleDrawer: () => void;
}
