import React, { PropsWithChildren } from "react";
import { InputLabel, FormHelperText } from "@mui/material";

import { BCTooltipPopover } from "../BCTooltipPopover";
import { BCUniversalGrid } from "../BCUniversalGrid";
import { BCInputLabelWithPopoverProps } from "./types/BCInputLabelWithPopoverProps";

export const BCInputLabelWithPopover: React.FC<PropsWithChildren<BCInputLabelWithPopoverProps>> = (
  props
) => {
  const { popoverProps, inputLabelProps, instructionText, children } = props;

  return (
    <>
      <BCUniversalGrid container sx={{ alignItems: "center" }}>
        <InputLabel {...inputLabelProps} />
        {popoverProps && <BCTooltipPopover {...popoverProps}>{children}</BCTooltipPopover>}
      </BCUniversalGrid>
      {instructionText && (
        <FormHelperText className="labelInstructionText">{instructionText}</FormHelperText>
      )}
    </>
  );
};
