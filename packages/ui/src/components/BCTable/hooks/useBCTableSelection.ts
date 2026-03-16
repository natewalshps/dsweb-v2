import * as React from "react";
import type { BCId, UseBCTableSelectionOpts } from "../types/BCTable.types";

export function useBCTableSelection({
  selectedProp,
  onSelectedChange,
  selectionMode = "multiple",
}: UseBCTableSelectionOpts) {
  const [internalSelected, setInternalSelected] = React.useState<readonly BCId[]>([]);
  const selected = selectedProp ?? internalSelected;

  const setSelected = (ids: readonly BCId[]) => {
    if (onSelectedChange) {
      onSelectedChange(ids);
    } else {
      setInternalSelected(ids);
    }
  };

  const toggleOne = (id: BCId) => {
    if (selectionMode === "single") {
      setSelected(selected.includes(id) ? [] : [id]);
    } else {
      setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
    }
  };

  return { selected, toggleOne };
}
