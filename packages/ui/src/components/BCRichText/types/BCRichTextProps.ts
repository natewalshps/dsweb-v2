import { ComponentType } from "react";
import { type RoutingComponent } from "@uhg-skyline/types";
import { Config } from "dompurify";

export type LinkClickCallback = (text: string, href?: string) => void;

export interface BCRichTextProp {
  htmlString?: string;
  purifyConfig?: Config;
  onLinkClick?: LinkClickCallback;
  routingComponent?: ComponentType<RoutingComponent>;
}
