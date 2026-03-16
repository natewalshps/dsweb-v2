import React from "react";
import {
  PillAccordion,
  PillSummary,
  PillDetails,
  AccordionContainer,
  ExpandIcon,
  SummaryContentBox,
  TitleTypography,
  AdornmentBox,
} from "./BCAccordion.styles";
import { BCAccordionProps } from "./types/BCAccordionProps";

/* ---------- Component ---------- */
const BCAccordion: React.FC<BCAccordionProps> = ({
  items,
  allowMultiple = true,
  defaultOpenIds = [],
  openIds,
  onChangeOpenIds,
  className,
  sx,
  expandIcon,
  renderExpandIcon,
}) => {
  // Normalize IDs to at most one when allowMultiple is false
  const normalizeIds = (ids: string[]): string[] => (allowMultiple ? ids : ids.slice(0, 1));

  const isControlled = Array.isArray(openIds);
  const [internal, setInternal] = React.useState<string[]>(() => normalizeIds(defaultOpenIds));
  const currentOpen = normalizeIds(isControlled ? (openIds as string[]) : internal);
  const setOpen = React.useCallback(
    (next: string[]) => {
      if (!isControlled) setInternal(next);
      onChangeOpenIds?.(next);
    },
    [isControlled, onChangeOpenIds]
  );

  return (
    <AccordionContainer className={className} sx={sx}>
      {items.map((item) => {
        const expanded = currentOpen.includes(item.id);
        const resolvedExpandIcon = renderExpandIcon
          ? renderExpandIcon(expanded)
          : (expandIcon ?? <ExpandIcon />);
        return (
          <PillAccordion
            key={item.id}
            expanded={expanded}
            onChange={(_, exp) => {
              if (item.disabled) return;
              if (allowMultiple) {
                const next = exp
                  ? Array.from(new Set([...currentOpen, item.id]))
                  : currentOpen.filter((x) => x !== item.id);
                setOpen(next);
              } else {
                setOpen(exp ? [item.id] : []);
              }
            }}
            disabled={item.disabled}
            square={false}
            disableGutters
            slotProps={{ transition: { unmountOnExit: true } }}
          >
            <PillSummary
              expandIcon={resolvedExpandIcon}
              aria-controls={`${item.id}-content`}
              id={`${item.id}-header`}
            >
              <SummaryContentBox>
                <TitleTypography>{item.title}</TitleTypography>
                {item.rightAdornment ? <AdornmentBox>{item.rightAdornment}</AdornmentBox> : null}
              </SummaryContentBox>
            </PillSummary>
            <PillDetails id={`${item.id}-content`}>
              <section aria-labelledby={`${item.id}-header`}>{item.content}</section>
            </PillDetails>
          </PillAccordion>
        );
      })}
    </AccordionContainer>
  );
};

export default BCAccordion;
