import React from "react";
import { Stepper, Step, StepLabel, StepContent, StepIconProps } from "@mui/material";
import CheckCircle from "@mui/icons-material/CheckCircle";
import Close from "@mui/icons-material/Close";
import { BCBox } from "@components/BCBox";
import { BCBasicCard } from "@components/BCBasicCard";
import { BCTypography } from "@components/BCTypography";
import { BCVerticalMultiStepperProps } from "./types/BCVerticalMultiStepperProps";

// Custom step icon component
const CustomStepIcon: React.FC<StepIconProps & { isRejected?: boolean; isCompleted?: boolean }> = ({
  isRejected,
  isCompleted,
}) => {
  if (isRejected) {
    return (
      <BCBox
        sx={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "white",
          border: "2px solid",
          borderColor: "error.main",
          margin: "0 3px",
        }}
      >
        <Close
          sx={{
            color: "error.main",
            fontSize: 12,
          }}
        />
      </BCBox>
    );
  }

  // If step is completed, show CheckCircle with checkmark
  if (isCompleted) {
    return (
      <BCBox
        sx={{
          margin: "0 2px",
        }}
      >
        <CheckCircle
          sx={{
            color: "success.main",
            fontSize: 20,
          }}
        />
      </BCBox>
    );
  }

  // Otherwise, show just a green circle
  return (
    <BCBox
      sx={{
        width: 16,
        height: 16,
        borderRadius: "50%",
        bgcolor: "success.main",
        margin: "0 4px",
      }}
    />
  );
};

export const BCVerticalMultiStepper: React.FC<BCVerticalMultiStepperProps> = ({
  title,
  steps,
  dataTestId = "vertical-multi-stepper",
  cardProps,
}) => {
  return (
    <BCBasicCard dataTestId={dataTestId} borderStyle="outlined" cardColor="default" {...cardProps}>
      {/* Card Title */}
      <BCTypography
        variant="h5"
        sx={{ mb: 3, fontWeight: 400 }}
        data-testid={`${dataTestId}-title`}
      >
        {title}
      </BCTypography>

      {/* Stepper */}
      <Stepper
        activeStep={steps.length}
        orientation="vertical"
        sx={{
          "& .MuiStepConnector-root": {
            marginRight: 0,
            flexBasis: 0,
            maxWidth: "none",
          },
          "& .MuiStepConnector-line": {
            borderLeftWidth: 1,
            borderLeftStyle: "solid",
            borderLeftColor: "#6D6F70",
            borderTop: "none",
          },
          "& .MuiStepLabel-iconContainer": {
            padding: 0,
          },
          "& .MuiStepLabel-iconContainer.Mui-completed": {
            border: "none",
            borderColor: "transparent",
            background: "none",
          },
        }}
      >
        {steps.map((step, index) => {
          const isRejected = step.status === "rejected";
          const isCompleted = step.status === "completed";
          const isLast = index === steps.length - 1;

          return (
            <Step key={step.id} completed expanded data-testid={`${dataTestId}-step-${step.id}`}>
              <StepLabel
                slots={{
                  stepIcon: (props) => (
                    <CustomStepIcon {...props} isRejected={isRejected} isCompleted={isCompleted} />
                  ),
                }}
                data-testid={`${dataTestId}-step-${step.id}-label`}
                sx={{
                  padding: "4px 0",
                }}
              >
                {/* Title, separator dot, and date */}
                <BCBox
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <BCTypography
                    variant="body1"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                    data-testid={`${dataTestId}-step-${step.id}-title`}
                  >
                    {step.title}
                  </BCTypography>

                  <BCBox
                    sx={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      bgcolor: "text.primary",
                    }}
                    data-testid={`${dataTestId}-step-${step.id}-separator`}
                  />

                  <BCTypography
                    variant="body2"
                    sx={{ color: "text.secondary" }}
                    data-testid={`${dataTestId}-step-${step.id}-date`}
                  >
                    {step.date}
                  </BCTypography>
                </BCBox>
              </StepLabel>

              {step.content && (
                <StepContent
                  sx={{
                    borderLeft: isLast ? "none" : "1px solid",
                    borderLeftColor: "#6D6F70",
                    ml: "12px",
                    pl: "16px",
                  }}
                >
                  {/* Content */}
                  <BCBox
                    sx={{
                      color: "text.secondary",
                      "& > *": {
                        margin: 0,
                      },
                    }}
                    data-testid={`${dataTestId}-step-${step.id}-content`}
                  >
                    {step.content}
                  </BCBox>
                </StepContent>
              )}
            </Step>
          );
        })}
      </Stepper>
    </BCBasicCard>
  );
};

BCVerticalMultiStepper.displayName = "BCVerticalMultiStepper";

export default BCVerticalMultiStepper;
