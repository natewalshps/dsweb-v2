import { JSX } from "react";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import FlagIcon from "@mui/icons-material/Flag";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Star from "@mui/icons-material/Star";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { BCIconProps } from "./types/BCIconProps";

export const BCIcon = ({ iconType = "Transparent", dataTestId = "" }: BCIconProps): JSX.Element => {
  const dataTestIdPrefix = dataTestId ? `${dataTestId}-` : "";
  switch (iconType) {
    case "Success": {
      return (
        <CheckCircleIcon
          aria-hidden={false}
          aria-label="Action successful"
          data-testid={`${dataTestIdPrefix}CheckCircleIcon`}
        />
      );
    }
    case "Info": {
      return (
        <FlagIcon
          aria-hidden={false}
          aria-label="Important information"
          data-testid={`${dataTestIdPrefix}FlagIcon`}
        />
      );
    }
    case "Warning": {
      return (
        <WarningIcon
          aria-hidden={false}
          aria-label="Warning. Attention required."
          data-testid={`${dataTestIdPrefix}WarningIcon`}
        />
      );
    }
    case "Alert": {
      return (
        <ErrorIcon
          aria-hidden={false}
          aria-label="Alert occurred. Try again."
          data-testid={`${dataTestIdPrefix}ErrorIcon`}
        />
      );
    }
    case "Neutral": {
      return (
        <LocalOfferIcon
          aria-hidden={false}
          aria-label="FYI"
          data-testid={`${dataTestIdPrefix}LocalOfferIcon`}
        />
      );
    }
    case "Outlined": {
      return (
        <TaskAltIcon
          aria-hidden={false}
          aria-label="Preferred"
          data-testid={`${dataTestIdPrefix}TaskAltIcon`}
        />
      );
    }
    default: {
      return (
        <Star
          aria-hidden={false}
          aria-label="Important information"
          data-testid={`${dataTestIdPrefix}Star`}
        />
      );
    }
  }
};
