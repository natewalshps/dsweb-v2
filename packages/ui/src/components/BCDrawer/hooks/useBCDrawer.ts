import { useState, useCallback } from "react";
import { UseBCDrawerReturn } from "./useBCDrawerProps";

/**
 * Custom hook to manage BCDrawer state
 * @param initialOpen - Initial open state (default: false)
 * @returns Object with open state and control functions
 */
export const useBCDrawer = (initialOpen = false): UseBCDrawerReturn => {
  const [open, setOpen] = useState(initialOpen);

  const openDrawer = useCallback(() => {
    setOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleDrawer = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  return {
    open,
    openDrawer,
    closeDrawer,
    toggleDrawer,
  };
};
