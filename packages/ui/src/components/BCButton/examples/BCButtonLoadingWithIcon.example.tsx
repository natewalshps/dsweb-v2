import React from "react";
import { BCIconButton } from "@components/BCIconButton";
import { BCMUITooltip } from "@extra/mui/BCMUITooltip/BCMUITooltip";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export const BCButtonLoadingWithIconExample = () => {
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!loading) {
      return;
    }

    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timeout);
  }, [loading]);

  return (
    <BCMUITooltip title="Click to see loading">
      <BCIconButton onClick={() => setLoading(true)} loading={loading}>
        <ShoppingCartIcon />
      </BCIconButton>
    </BCMUITooltip>
  );
};
