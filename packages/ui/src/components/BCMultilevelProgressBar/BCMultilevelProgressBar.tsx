import React from "react";
import { BCMultilevelProgressBarProps } from "./types/BCMultilevelProgressBarProps";
import { BCBox } from "@components/BCBox";
import { BCBasicCard } from "@components/BCBasicCard";
import { BCTypography } from "@components/BCTypography";
import { BCLinearProgress } from "@components/BCLinearProgress";
import { Tooltip, IconButton } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

export const BCMultilevelProgressBar: React.FC<BCMultilevelProgressBarProps> = ({
  dataTestId = "multilevel-progress-bar",
  variant = "multilevel",
  subtitle,
  title,
  tooltipText,
  totalAmount = 100,
  accumulatedAmount = 0,
  spentAmount = 0,
  cardColor = "default",
  borderStyle = "outlined",
  borderRadiusSize = "mediumBorderRadius",
}) => {
  // Calculate percentages for multilevel variant
  const accumulatedPercentage = (accumulatedAmount / totalAmount) * 100;
  const spentPercentage = (spentAmount / totalAmount) * 100;
  const remainingAmount = totalAmount - accumulatedAmount - spentAmount;
  const isDeductibleMet = remainingAmount <= 0;

  // Calculate for simple variant (using accumulatedAmount as client paid)
  const insuranceCoveredAmount = totalAmount - accumulatedAmount;

  const formattedTotal = `$${totalAmount.toLocaleString()}`;

  return (
    <BCBasicCard
      data-testid={dataTestId}
      cardColor={cardColor}
      borderStyle={borderStyle}
      borderRadiusSize={borderRadiusSize}
    >
      {subtitle && (
        <BCTypography variant="subtitle1" color="text.secondary" mb={0.5}>
          {subtitle}
        </BCTypography>
      )}
      <BCBox
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        {title && (
          <BCBox sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <BCTypography variant="h5" component="h3" sx={{ fontSize: 24 }}>
              {title}
            </BCTypography>
            {tooltipText && (
              <Tooltip title={tooltipText} arrow placement="top">
                <IconButton
                  size="small"
                  sx={{
                    "&.MuiIconButton-root": {
                      padding: 0,
                      width: "auto",
                      height: "auto",
                    },
                  }}
                  data-testid={`${dataTestId}-tooltip-icon`}
                >
                  <HelpOutlineIcon color="primary" sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>
            )}
          </BCBox>
        )}
        <BCTypography variant="h6" component="span" sx={{ fontSize: 24 }}>
          {formattedTotal}
        </BCTypography>
      </BCBox>

      {/* Progress Bar */}
      {variant === "simple" ? (
        // Simple variant: Single progress bar with BCLinearProgress
        <BCLinearProgress
          variant="determinate"
          value={accumulatedPercentage}
          data-testid={`${dataTestId}-client-paid`}
          sx={{
            "&.MuiLinearProgress-root": {
              height: 8,
              borderRadius: 0,
              outline: "none",
              backgroundColor: "grey.300",
            },
            "& .MuiLinearProgress-bar.MuiLinearProgress-bar": {
              background: "#066605",
              borderRadius: 0,
            },
          }}
        />
      ) : (
        // Multilevel variant: Two bars with accumulated and spent
        <BCBox
          role="progressbar"
          aria-label={`Total progress: ${(accumulatedPercentage + spentPercentage).toFixed(0)}%`}
          aria-valuenow={Math.round(accumulatedPercentage + spentPercentage)}
          aria-valuemin={0}
          aria-valuemax={100}
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            width: "100%",
          }}
        >
          <BCBox
            sx={{
              display: "flex",
              flexDirection: "row",
              flex: 1,
              height: 8,
              gap: 1,
            }}
          >
            {/* First Progress bar: Accumulated */}
            {accumulatedPercentage > 0 && (
              <BCBox
                aria-label={`Accumulated: $${accumulatedAmount.toLocaleString()}`}
                sx={{
                  width: `${accumulatedPercentage}%`,
                  height: "100%",
                  backgroundColor: "primary.main",
                }}
                data-testid={`${dataTestId}-accumulated`}
              />
            )}
            {/* Container for second progress bar (green) and remaining space (grey) - no gap between them */}
            <BCBox
              sx={{
                flex: 1,
                height: "100%",
                display: "flex",
                flexDirection: "row",
                backgroundColor: "grey.300",
              }}
            >
              {/* Second Progress bar: Spent */}
              {spentPercentage > 0 && (
                <BCBox
                  aria-label={`Spent: $${spentAmount.toLocaleString()}, Remaining: $${remainingAmount.toLocaleString()}`}
                  sx={{
                    width: `${(spentPercentage / (100 - accumulatedPercentage)) * 100}%`,
                    height: "100%",
                    backgroundColor: "#066605",
                  }}
                  data-testid={`${dataTestId}-spent`}
                />
              )}
            </BCBox>
          </BCBox>
          {/* Check icon when deductible is met */}
          {isDeductibleMet && <CheckCircleIcon sx={{ color: "#066605", fontSize: 20 }} />}
        </BCBox>
      )}

      {/* Labels */}
      {variant === "simple" ? (
        // Simple variant labels
        <BCBox
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 2,
          }}
        >
          <BCTypography color="#066605">
            <BCTypography component="span" fontWeight="bold" color="inherit">
              {`$${accumulatedAmount.toLocaleString()}`}
            </BCTypography>
            {` client paid`}
          </BCTypography>
          <BCTypography color="grey.600">
            <BCTypography component="span" fontWeight="bold" color="inherit">
              {`$${insuranceCoveredAmount.toLocaleString()}`}
            </BCTypography>
            {` insurance covered`}
          </BCTypography>
        </BCBox>
      ) : (
        // Multilevel variant labels
        <BCBox
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 2,
          }}
        >
          <BCBox sx={{ display: "flex", gap: 1 }}>
            <BCTypography color="primary.main">
              <BCTypography component="span" fontWeight="bold" color="inherit">
                {`$${accumulatedAmount.toLocaleString()}`}
              </BCTypography>
              {` accumulated at time of claim`}
            </BCTypography>
            <BCTypography color="#066605">
              <BCTypography component="span" fontWeight="bold" color="inherit">
                {`$${spentAmount.toLocaleString()}`}
              </BCTypography>
              {` spent`}
            </BCTypography>
          </BCBox>
          {isDeductibleMet ? (
            <BCTypography color="#066605" fontWeight="bold">
              Deductible met
            </BCTypography>
          ) : (
            <BCTypography>
              {`remaining `}
              <BCTypography component="span" fontWeight="bold">
                {`$${remainingAmount.toLocaleString()}`}
              </BCTypography>
            </BCTypography>
          )}
        </BCBox>
      )}
    </BCBasicCard>
  );
};

BCMultilevelProgressBar.displayName = "BCMultilevelProgressBar";

export default BCMultilevelProgressBar;
