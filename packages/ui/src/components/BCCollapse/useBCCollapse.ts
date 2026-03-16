import React from "react";

export function useBCCollapse(options?: { collapsed: boolean }) {
  const [collapsed, setCollapsed] = React.useState(options ? options.collapsed : true);

  function toggle() {
    setCollapsed(!collapsed);
  }

  function show() {
    setCollapsed(false);
  }

  function hide() {
    setCollapsed(true);
  }

  return {
    collapsed,
    toggle,
    show,
    hide,
  };
}
