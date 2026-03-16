import React from "react";
import {
  SelectProps as MUISelectProps,
  OutlinedInput,
  FilledInput,
  Tooltip,
  useTheme,
} from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { BCMenuItem } from "../BCMenuItem";
import { AiSummaryIcon, AiQuestionIcon, CustomizeExperienceIcon } from "../../icons";
import { BCSelectProps } from "./types/BCSelectProps";
import {
  StyledSelect,
  isOverflowing,
  SelectContainer,
  StyledInputLabel,
  TooltipWrapper,
  SelectBox,
  StyledAiIcon,
  PrefixContainer,
  PrefixText,
  ValueText,
  MenuItemLabel,
  getMenuPaperStyles,
  tooltipStyles,
  triggerTooltipStyles,
} from "./BCSelect.styles";

export const BCSelect: React.FC<BCSelectProps> = ({
  prefix,
  renderValue,
  variant = "outlined",
  IconComponent = KeyboardArrowDownRoundedIcon,
  input,
  MenuProps,
  sx,
  children,
  menuItems,
  label,
  defaultLabel,
  ariaLabel,
  ariaDescribedBy,
  dataTestId,
  ...rest
}) => {
  const theme = useTheme();
  const selectRef = React.useRef<HTMLDivElement>(null);

  // Track open state locally for uncontrolled Select
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const actualOpen = rest.open ?? isMenuOpen;

  // Tooltip for the SELECT TRIGGER (already existed)
  const [showTriggerTooltip, setShowTriggerTooltip] = React.useState(false);
  const [triggerTooltipText, setTriggerTooltipText] = React.useState("");

  // Track overflow per-menu-item (value -> isOverflow)
  const [overflowMap, setOverflowMap] = React.useState<Record<string, boolean>>({});

  // Refs for each menu item's label span (value -> HTMLElement)
  const itemSpanRefs = React.useRef<Record<string, HTMLElement | null>>({});

  const labelId = React.useId();
  const selectId = React.useId();
  const accessibleLabel = ariaLabel || label || "Select option";

  /** Detect trigger (selected value) truncation to show Tooltip */
  React.useEffect(() => {
    const checkTruncation = () => {
      const selectElement = selectRef.current?.querySelector(
        ".MuiSelect-select"
      ) as HTMLElement | null;
      if (selectElement) {
        const isTruncated = selectElement.scrollWidth > selectElement.clientWidth;
        setShowTriggerTooltip(isTruncated);
        if (isTruncated) {
          setTriggerTooltipText(selectElement.textContent || "");
        }
      }
    };

    checkTruncation();
    const t = setTimeout(checkTruncation, 100);
    return () => clearTimeout(t);
  }, [rest.value, menuItems, prefix, defaultLabel]);

  /**
   * Measure menu item overflow on open and react to size changes.
   * Uses ResizeObserver when available; falls back to window resize + setTimeout.
   */
  React.useEffect(() => {
    // If menu is closed, clear refs and map
    if (!actualOpen) {
      itemSpanRefs.current = {};
      setOverflowMap({});
      return;
    }

    const measureAll = () => {
      const next: Record<string, boolean> = {};
      const entries = Object.entries(itemSpanRefs.current);
      for (const [key, el] of entries) {
        if (el) next[key] = isOverflowing(el);
      }
      setOverflowMap((prev) => {
        // shallow compare to avoid unnecessary re-renders
        const allKeys = new Set([...Object.keys(prev), ...Object.keys(next)]);
        for (const k of allKeys) {
          if (prev[k] !== next[k]) return next;
        }
        return prev;
      });
    };

    let ro: ResizeObserver | null = null;
    const timers: number[] = [];

    // Observe when possible
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        measureAll();
      });

      // Observe current spans
      Object.values(itemSpanRefs.current).forEach((span) => {
        if (span) ro!.observe(span);
      });

      // Initial measurement after layout settles
      timers.push(window.setTimeout(measureAll, 50));
    } else {
      // Fallback: measure on window resize and initial delay
      const onResize = () => measureAll();
      window.addEventListener("resize", onResize);
      timers.push(window.setTimeout(measureAll, 50));

      // Cleanup for fallback
      return () => {
        window.removeEventListener("resize", onResize);
        timers.forEach((id) => clearTimeout(id));
      };
    }

    // Cleanup for ResizeObserver path
    return () => {
      ro?.disconnect();
      timers.forEach((id) => clearTimeout(id));
    };
  }, [actualOpen, menuItems, variant]);

  /** Input element by variant (yours, unchanged) */
  const inputByVariant = React.useMemo(() => {
    if (input) return input;
    if (variant === "filled") {
      return <FilledInput disableUnderline />;
    }
    return <OutlinedInput />;
  }, [variant, input]);

  /** RenderValue with optional prefix and default label (yours, kept) */
  const composedRenderValue =
    renderValue ||
    ((selected) => {
      const valueText = Array.isArray(selected) ? selected.join(", ") : String(selected ?? "");
      if (!valueText || (Array.isArray(selected) && selected.length === 0)) {
        return defaultLabel || "";
      }
      let displayText = valueText;
      if (menuItems && menuItems.length > 0) {
        if (Array.isArray(selected)) {
          displayText = selected
            .map((val) => {
              const item = menuItems.find((mi) => mi.value === val);
              return item ? item.label : val;
            })
            .join(", ");
        } else {
          const selectedItem = menuItems.find((mi) => mi.value === selected);
          displayText = selectedItem ? selectedItem.label : valueText;
        }
      }
      if (prefix) {
        return (
          <PrefixContainer>
            <PrefixText>{prefix}</PrefixText>
            <ValueText>{displayText}</ValueText>
          </PrefixContainer>
        );
      }
      return displayText;
    });

  /**
   * Keyboard navigation with wrap-around for menu items
   */
  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    const key = event.key;
    if (key !== "ArrowDown" && key !== "ArrowUp") return;
    if (!menuItems || menuItems.length === 0) return;

    // Use the same filtering logic as renderMenuItems
    const renderedItems =
      variant === "filled" ? menuItems : menuItems.filter((item) => !item.isAiAction);
    if (renderedItems.length === 0) return;

    // Get only non-disabled items for navigation
    const navigableItems = renderedItems.filter((item) => !item.disabled);
    if (navigableItems.length === 0) return;

    // Find which item currently has focus
    const currentFocused = document.activeElement;
    const currentIndex = navigableItems.findIndex((item) => {
      const element = document.querySelector(`[data-value="${CSS.escape(item.value)}"]`);
      return element === currentFocused;
    });

    // If no menu item is focused yet, let MUI handle the initial focus
    if (currentIndex === -1) return;

    let nextIndex: number;

    if (key === "ArrowDown") {
      nextIndex = currentIndex === navigableItems.length - 1 ? 0 : currentIndex + 1;
    } else {
      nextIndex = currentIndex === 0 ? navigableItems.length - 1 : currentIndex - 1;
    }

    // Only prevent default and manually focus at wrap boundaries
    const isWrapping =
      (key === "ArrowDown" && currentIndex === navigableItems.length - 1) ||
      (key === "ArrowUp" && currentIndex === 0);

    if (isWrapping) {
      event.preventDefault();
      event.stopPropagation();

      const nextItem = navigableItems[nextIndex];
      const nextElement = document.querySelector(
        `[data-value="${CSS.escape(nextItem.value)}"]`
      ) as HTMLElement;
      if (nextElement) {
        nextElement.focus();
      }
    }
    // For non-wrapping navigation, let MUI handle it naturally
  };

  // Default dropdown (Menu) look
  const defaultMenuProps = {
    autoFocus: true,
    disableAutoFocusItem: false,
    anchorOrigin: { vertical: "bottom" as const, horizontal: "left" as const },
    transformOrigin: { vertical: "top" as const, horizontal: "left" as const },
    PaperProps: getMenuPaperStyles(theme),
    MenuListProps: {
      dense: false,
      role: "listbox",
      "aria-label": `${accessibleLabel} options`,
    },
  };

  const mergedMenuProps = {
    ...defaultMenuProps,
    ...(MenuProps ?? {}),
    PaperProps: {
      ...defaultMenuProps.PaperProps,
      ...(MenuProps?.PaperProps ?? {}),
      sx: {
        ...((defaultMenuProps.PaperProps as { sx?: object })?.sx || {}),
        ...((MenuProps?.PaperProps as { sx?: object })?.sx || {}),
      },
    },
    MenuListProps: {
      ...defaultMenuProps.MenuListProps,
      ...(MenuProps?.MenuListProps ?? {}),
      onKeyDown: (e: React.KeyboardEvent) => {
        handleMenuKeyDown(e);
        // Optional chaining preferred; avoids nested conditionals
        MenuProps?.MenuListProps?.onKeyDown?.(e as React.KeyboardEvent<HTMLUListElement>);
      },
    },
    // Optional: wire TransitionProps.onEntered if needed
  };

  const renderMenuItems = () => {
    if (menuItems && menuItems.length > 0) {
      const filteredItems =
        variant === "filled" ? menuItems : menuItems.filter((item) => !item.isAiAction);

      return filteredItems.map((item) => {
        let iconToRender = item.icon;

        if (item.isAiAction && variant === "filled" && !item.icon) {
          const aiType = item.aiActionType || "summary";
          if (aiType === "question") {
            iconToRender = <AiQuestionIcon aria-hidden />;
          } else if (aiType === "customize_experience") {
            iconToRender = <CustomizeExperienceIcon aria-hidden />;
          } else {
            iconToRender = <AiSummaryIcon aria-hidden />;
          }
        }

        const itemClassName = item.isAiAction ? "bc-menu-cta" : "bc-menu-item";
        const finalClassName = item.className
          ? `${itemClassName} ${item.className}`
          : itemClassName;

        const valueKey = String(item.value);
        const showItemTooltip = !!overflowMap[valueKey];

        const LabelSpan = (
          <MenuItemLabel
            ref={(el) => {
              itemSpanRefs.current[valueKey] = el;
            }}
            title={showItemTooltip ? item.label : undefined}
          >
            {item.label}
          </MenuItemLabel>
        );

        return (
          <BCMenuItem
            key={item.value}
            value={item.value}
            className={finalClassName}
            disabled={item.disabled}
            onClick={item.onClick}
            disableRipple={item.disableRipple}
            /**
             * Accessibility:
             * - Do NOT force role="option" here (Sonar warning).
             * - Let MUI's Select/MenuItem infra set correct aria/role.
             * - Also omit manual aria-selected to avoid conflicts.
             */
            data-value={item.value}
            data-show-border={item.showBorder ? "true" : "false"}
            aria-label={item.label}
          >
            {iconToRender /* previously: {iconToRender && iconToRender} */}

            {showItemTooltip ? (
              <Tooltip
                title={item.label}
                placement="right"
                enterDelay={200}
                arrow
                disableInteractive
                slotProps={tooltipStyles}
              >
                {LabelSpan}
              </Tooltip>
            ) : (
              LabelSpan
            )}
          </BCMenuItem>
        );
      });
    }
    return children;
  };

  return (
    <SelectContainer data-testid={dataTestId}>
      {label && (
        <StyledInputLabel id={labelId} isDisabled={rest.disabled}>
          {label}
        </StyledInputLabel>
      )}

      {/* Trigger tooltip when the SELECTED text is truncated */}
      <Tooltip
        title={showTriggerTooltip ? triggerTooltipText : ""}
        arrow
        placement="top"
        enterDelay={200}
        disableInteractive
        slotProps={triggerTooltipStyles}
      >
        <TooltipWrapper>
          <SelectBox ref={selectRef} sx={sx}>
            {variant === "filled" && <StyledAiIcon aria-hidden="true" isDisabled={rest.disabled} />}

            <StyledSelect
              id={selectId}
              customVariant={variant}
              variant="outlined"
              IconComponent={IconComponent}
              input={inputByVariant}
              displayEmpty={!!defaultLabel}
              {...(composedRenderValue && { renderValue: composedRenderValue })}
              MenuProps={mergedMenuProps}
              aria-label={accessibleLabel}
              aria-labelledby={label ? labelId : undefined}
              aria-describedby={ariaDescribedBy}
              onOpen={(e) => {
                setIsMenuOpen(true);
                rest.onOpen?.(e);
              }}
              onClose={(e) => {
                setIsMenuOpen(false);
                rest.onClose?.(e);
              }}
              inputProps={{
                "aria-label": accessibleLabel,
                role: "combobox",
                "aria-expanded": actualOpen,
                "aria-haspopup": "listbox",
                tabIndex: rest.disabled ? -1 : 0,
                ...rest.inputProps,
              }}
              {...rest}
            >
              {renderMenuItems()}
            </StyledSelect>
          </SelectBox>
        </TooltipWrapper>
      </Tooltip>
    </SelectContainer>
  );
};

export type { MUISelectProps };
