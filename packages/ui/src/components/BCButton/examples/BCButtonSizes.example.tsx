import { BCButton } from "@components/BCButton";
import { BCBox } from "@components/BCBox";

export const BCButtonSizesExample = () => {
  return (
    <BCBox sx={{ "& button": { m: 1 } }}>
      <div>
        <BCButton size="small">Small</BCButton>
        <BCButton size="medium">Medium</BCButton>
        <BCButton size="large">Large</BCButton>
      </div>
      <div>
        <BCButton variant="outlined" size="small">
          Small
        </BCButton>
        <BCButton variant="outlined" size="medium">
          Medium
        </BCButton>
        <BCButton variant="outlined" size="large">
          Large
        </BCButton>
      </div>
      <div>
        <BCButton variant="contained" size="small">
          Small
        </BCButton>
        <BCButton variant="contained" size="medium">
          Medium
        </BCButton>
        <BCButton variant="contained" size="large">
          Large
        </BCButton>
      </div>
    </BCBox>
  );
};
