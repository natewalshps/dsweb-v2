import { BCMultilevelProgressBar } from "../index";
import { BCBox } from "@components/BCBox";

export const BCMultilevelProgressBarDefaultExample = () => {
  return (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar
        subtitle="Individual"
        title="Deductible"
        totalAmount={5000}
        accumulatedAmount={1000}
        spentAmount={1500}
      />
    </BCBox>
  );
};
