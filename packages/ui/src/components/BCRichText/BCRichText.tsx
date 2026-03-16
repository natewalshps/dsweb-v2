import React, { FC, useMemo } from "react";
import DOMPurify from "dompurify";
import parse, { HTMLReactParserOptions, domToReact, Element, DOMNode } from "html-react-parser";
import { Link, Typography, TypographyVariant } from "@mui/material";
import { isText } from "domhandler";
import { type RoutingComponent } from "@uhg-skyline/types";
import { BCRichTextProp, LinkClickCallback } from "./types/BCRichTextProps";

function formatLinkHref(url: string) {
  if (url.startsWith("/") && url.endsWith(".html")) {
    return url.slice(0, -5);
  }
  if (url.startsWith("/") && url.includes(".html")) {
    return url.replace(/\.html/g, "");
  }

  return url;
}

// Used in the event that the children of a link are not text nodes
function childrenToString(children?: DOMNode[]): string {
  return (
    children
      ?.map((child) => {
        if (isText(child)) {
          return child.data;
        } else if (child instanceof Element && child.children) {
          return childrenToString(child.children as Element[]);
        } else {
          return "";
        }
      })
      .join("") || ""
  );
}

function createParserOptions(
  onLinkClick?: LinkClickCallback,
  routingComponent?: React.ComponentType<RoutingComponent>
): HTMLReactParserOptions {
  return {
    replace: (domNode, index) => {
      if (domNode instanceof Element) {
        const { name, attribs, children } = domNode;
        const parsedChildren =
          children &&
          domToReact(children as Element[], createParserOptions(onLinkClick, routingComponent));

        if (name === "b" || name === "strong") {
          return (
            <Typography key={index} component="strong">
              {parsedChildren}
            </Typography>
          );
        } else if (name === "a") {
          const linkProps = {
            key: index,
            onClick: () =>
              onLinkClick?.(
                childrenToString(children as Element[]),
                formatLinkHref(attribs?.["href"] || "")
              ),
            variant: "body1" as const,
            target: attribs?.["target"],
            underline: "always" as const,
            children: parsedChildren,
          };

          if (routingComponent) {
            const RouterComponent = routingComponent as any;
            return (
              <RouterComponent
                key={index}
                to={formatLinkHref(attribs?.["href"] || "")}
                onClick={() =>
                  onLinkClick?.(
                    childrenToString(children as Element[]),
                    formatLinkHref(attribs?.["href"] || "")
                  )
                }
                target={attribs?.["target"]}
                style={{ textDecoration: "underline" }}
              >
                {parsedChildren}
              </RouterComponent>
            );
          } else {
            return <Link {...linkProps} href={formatLinkHref(attribs?.["href"] || "")} />;
          }
        } else if (name === "p") {
          return <Typography key={index}>{parsedChildren}</Typography>;
        } else if (["h1", "h2", "h3", "h4", "h5", "h6"].includes(name)) {
          return (
            <Typography key={index} variant={name as TypographyVariant}>
              {parsedChildren}
            </Typography>
          );
        }
      }
      return null;
    },
  };
}

export const BCRichText: FC<BCRichTextProp> = ({
  htmlString = "",
  purifyConfig,
  onLinkClick,
  routingComponent,
}) => {
  const parsedHtml = useMemo(() => {
    const additionalAttrs = Array.isArray(purifyConfig?.ADD_ATTR) ? purifyConfig.ADD_ATTR : [];
    const sanitizedHtml = DOMPurify.sanitize(htmlString, {
      ADD_ATTR: ["href", "target"].concat(additionalAttrs),
      ...purifyConfig,
    });
    return parse(sanitizedHtml, createParserOptions(onLinkClick, routingComponent));
  }, [htmlString, purifyConfig, onLinkClick, routingComponent]);

  return <>{parsedHtml}</>;
};
