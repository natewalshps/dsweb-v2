import { Breakpoint } from "@mui/material";
import { JSX } from "react";

type ImageProps =
  | { image?: undefined; imageAlt?: undefined; imageHeight?: undefined }
  | { image: string; imageAlt?: string; imageHeight?: string };

type PrimaryButtonProps =
  | { primaryButtonText?: undefined; onPrimaryAction?: undefined }
  | { primaryButtonText: string; onPrimaryAction: () => void };

type SecondaryButtonProps =
  | { secondaryButtonText?: undefined; onSecondaryAction?: undefined }
  | { secondaryButtonText: string; onSecondaryAction: () => void };

interface BaseModalProps {
  "data-testid"?: string;
  "data-role"?: string;
  open: boolean;
  alertMessage?: string;
  header?: string;
  onModalClose?: () => void;
  icon?: JSX.Element;
  maxWidth?: Breakpoint | false;
}

export type BCModalProps = BaseModalProps & ImageProps & PrimaryButtonProps & SecondaryButtonProps;
