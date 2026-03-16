import { useRef, useEffect } from "react";
import { UseBCButtonGroupParams } from "../types/BCButtonGroup.types";

export const useBCButtonGroup = ({ buttons, enableKeyboardNavigation }: UseBCButtonGroupParams) => {
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const groupRef = useRef<HTMLDivElement>(null);

  /**
   * Keyboard navigation:
   * Arrow keys cycle, Home/End jump, Enter/Space handled by browser
   */
  useEffect(() => {
    if (!enableKeyboardNavigation) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (!target || !groupRef.current?.contains(target)) return;

      const enabledButtons = buttons.filter((btn) => !btn.disabled);
      const currentIndex = enabledButtons.findIndex(
        (btn) => buttonRefs.current.get(btn.id) === target
      );

      if (currentIndex === -1) return;

      let nextIndex: number | null = null;

      switch (event.key) {
        case "ArrowLeft":
        case "ArrowUp":
          event.preventDefault();
          nextIndex = currentIndex > 0 ? currentIndex - 1 : enabledButtons.length - 1;
          break;
        case "ArrowRight":
        case "ArrowDown":
          event.preventDefault();
          nextIndex = currentIndex < enabledButtons.length - 1 ? currentIndex + 1 : 0;
          break;
        case "Home":
          event.preventDefault();
          nextIndex = 0;
          break;
        case "End":
          event.preventDefault();
          nextIndex = enabledButtons.length - 1;
          break;
      }

      if (nextIndex !== null) {
        const nextButton = buttonRefs.current.get(enabledButtons[nextIndex].id);
        nextButton?.focus();
      }
    };

    // Attach at document to support key events regardless of inner focus quirks
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [buttons, enableKeyboardNavigation]);

  /**
   * Set/unset ref for a button
   */
  const setButtonRef = (id: string, element: HTMLButtonElement | null) => {
    if (element) buttonRefs.current.set(id, element);
    else buttonRefs.current.delete(id);
  };

  return {
    groupRef,
    setButtonRef,
  };
};
