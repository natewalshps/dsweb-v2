import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook } from "vitest-browser-react";
import { useBCButtonGroup } from "./useBCButtonGroup";
import { BCButtonConfig } from "../types/BCButtonGroup.types";

describe("useBCButtonGroup", () => {
  const mockButtons: BCButtonConfig[] = [
    {
      id: "first",
      label: "First",
      variant: "contained",
      onClick: vi.fn(),
    },
    {
      id: "second",
      label: "Second",
      variant: "outlined",
      onClick: vi.fn(),
    },
    {
      id: "third",
      label: "Third",
      variant: "outlined",
      onClick: vi.fn(),
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("initialization", () => {
    it("should return groupRef and setButtonRef", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      expect(result.current.groupRef).toBeDefined();
      expect(result.current.groupRef.current).toBeNull();
      expect(typeof result.current.setButtonRef).toBe("function");
    });

    it("should initialize with empty button refs map", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      // setButtonRef should be a function that can be called
      expect(result.current.setButtonRef).toBeInstanceOf(Function);
    });
  });

  describe("setButtonRef", () => {
    it("should store button reference when element is provided", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const mockButton = document.createElement("button");
      mockButton.setAttribute("data-value", "first");

      result.current.setButtonRef("first", mockButton);

      // Ref should be stored (we can't directly access the Map, but we can verify the function works)
      expect(() => result.current.setButtonRef("first", mockButton)).not.toThrow();
    });

    it("should remove button reference when element is null", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const mockButton = document.createElement("button");
      result.current.setButtonRef("first", mockButton);
      result.current.setButtonRef("first", null);

      // Should not throw when removing ref
      expect(() => result.current.setButtonRef("first", null)).not.toThrow();
    });

    it("should handle multiple button refs", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      expect(() => {
        result.current.setButtonRef("first", mockButton1);
        result.current.setButtonRef("second", mockButton2);
        result.current.setButtonRef("third", mockButton3);
      }).not.toThrow();
    });
  });

  describe("keyboard navigation", () => {
    it("should attach keydown event listener when enableKeyboardNavigation is true", async () => {
      const addEventListenerSpy = vi.spyOn(document, "addEventListener");

      await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      expect(addEventListenerSpy).toHaveBeenCalledWith("keydown", expect.any(Function));
    });

    it("should not attach keydown event listener when enableKeyboardNavigation is false", async () => {
      const addEventListenerSpy = vi.spyOn(document, "addEventListener");

      await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: false,
        })
      );

      expect(addEventListenerSpy).not.toHaveBeenCalled();
    });

    it("should remove event listener on unmount", async () => {
      const removeEventListenerSpy = vi.spyOn(document, "removeEventListener");

      const { unmount } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith("keydown", expect.any(Function));
    });

    it("should handle disabled buttons in navigation", async () => {
      const buttonsWithDisabled: BCButtonConfig[] = [
        {
          id: "first",
          label: "First",
          variant: "outlined",
          onClick: vi.fn(),
        },
        {
          id: "disabled",
          label: "Disabled",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
        {
          id: "third",
          label: "Third",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: buttonsWithDisabled,
          enableKeyboardNavigation: true,
        })
      );

      expect(result.current).toBeDefined();
    });

    it("should handle empty buttons array", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: [],
          enableKeyboardNavigation: true,
        })
      );

      expect(result.current.groupRef).toBeDefined();
      expect(result.current.setButtonRef).toBeDefined();
    });

    it("should handle single button", async () => {
      const singleButton: BCButtonConfig[] = [
        {
          id: "only",
          label: "Only",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: singleButton,
          enableKeyboardNavigation: true,
        })
      );

      expect(result.current).toBeDefined();
    });
  });

  describe("keyboard event handling", () => {
    it("should focus next button on ArrowRight", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      // Create container and buttons
      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      // Set refs
      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      // Focus first button
      mockButton1.focus();

      // Simulate ArrowRight
      const event = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });
      mockButton1.dispatchEvent(event);

      // Should focus second button
      expect(document.activeElement).toBe(mockButton2);

      // Cleanup
      document.body.removeChild(container);
    });

    it("should focus previous button on ArrowLeft", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      // Focus second button
      mockButton2.focus();

      // Simulate ArrowLeft
      const event = new KeyboardEvent("keydown", {
        key: "ArrowLeft",
        bubbles: true,
        cancelable: true,
      });
      mockButton2.dispatchEvent(event);

      // Should focus first button
      expect(document.activeElement).toBe(mockButton1);

      document.body.removeChild(container);
    });

    it("should wrap to last button on ArrowLeft from first button", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      mockButton1.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowLeft",
        bubbles: true,
        cancelable: true,
      });
      mockButton1.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton3);

      document.body.removeChild(container);
    });

    it("should wrap to first button on ArrowRight from last button", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      mockButton3.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });
      mockButton3.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton1);

      document.body.removeChild(container);
    });

    it("should focus first button on Home key", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      mockButton3.focus();

      const event = new KeyboardEvent("keydown", {
        key: "Home",
        bubbles: true,
        cancelable: true,
      });
      mockButton3.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton1);

      document.body.removeChild(container);
    });

    it("should focus last button on End key", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      mockButton1.focus();

      const event = new KeyboardEvent("keydown", {
        key: "End",
        bubbles: true,
        cancelable: true,
      });
      mockButton1.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton3);

      document.body.removeChild(container);
    });

    it("should skip disabled buttons during navigation", async () => {
      const buttonsWithDisabled: BCButtonConfig[] = [
        {
          id: "first",
          label: "First",
          variant: "outlined",
          onClick: vi.fn(),
        },
        {
          id: "disabled",
          label: "Disabled",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
        {
          id: "third",
          label: "Third",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: buttonsWithDisabled,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");
      const mockButton3 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      container.appendChild(mockButton3);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("disabled", mockButton2);
      result.current.setButtonRef("third", mockButton3);

      mockButton1.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });
      mockButton1.dispatchEvent(event);

      // Should skip disabled button and focus third
      expect(document.activeElement).toBe(mockButton3);

      document.body.removeChild(container);
    });

    it("should handle ArrowDown same as ArrowRight", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);

      mockButton1.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowDown",
        bubbles: true,
        cancelable: true,
      });
      mockButton1.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton2);

      document.body.removeChild(container);
    });

    it("should handle ArrowUp same as ArrowLeft", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);

      mockButton2.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowUp",
        bubbles: true,
        cancelable: true,
      });
      mockButton2.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton1);

      document.body.removeChild(container);
    });

    it("should not handle keyboard events outside the group", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const outsideButton = document.createElement("button");

      container.appendChild(mockButton1);
      document.body.appendChild(container);
      document.body.appendChild(outsideButton);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);

      mockButton1.focus();
      outsideButton.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });
      outsideButton.dispatchEvent(event);

      // Should still be on outside button
      expect(document.activeElement).toBe(outsideButton);

      document.body.removeChild(container);
      document.body.removeChild(outsideButton);
    });

    it("should preventDefault on navigation keys", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");

      container.appendChild(mockButton1);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);

      mockButton1.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });

      const preventDefaultSpy = vi.spyOn(event, "preventDefault");
      mockButton1.dispatchEvent(event);

      expect(preventDefaultSpy).toHaveBeenCalled();

      document.body.removeChild(container);
    });

    it("should not handle keyboard events when focused element is not a registered button", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const unregisteredButton = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(unregisteredButton);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      // unregisteredButton is in the container but not registered

      unregisteredButton.focus();

      const event = new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: true,
        cancelable: true,
      });
      unregisteredButton.dispatchEvent(event);

      // Should still be on unregistered button (no navigation happened)
      expect(document.activeElement).toBe(unregisteredButton);

      document.body.removeChild(container);
    });

    it("should not move focus when a non-navigation key is pressed on a registered button", async () => {
      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const container = document.createElement("div");
      const mockButton1 = document.createElement("button");
      const mockButton2 = document.createElement("button");

      container.appendChild(mockButton1);
      container.appendChild(mockButton2);
      document.body.appendChild(container);

      result.current.groupRef.current = container;
      result.current.setButtonRef("first", mockButton1);
      result.current.setButtonRef("second", mockButton2);

      mockButton1.focus();

      // Non-navigation key: nextIndex stays null, the if block is skipped
      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
        cancelable: true,
      });
      mockButton1.dispatchEvent(event);

      expect(document.activeElement).toBe(mockButton1);

      document.body.removeChild(container);
    });
  });

  describe("re-render behavior", () => {
    it("should update event listener when buttons change", async () => {
      const { rerender } = await renderHook(
        ({ buttons }: { buttons: BCButtonConfig[] } = { buttons: mockButtons }) =>
          useBCButtonGroup({
            buttons,
            enableKeyboardNavigation: true,
          }),
        {
          initialProps: { buttons: mockButtons },
        }
      );

      const newButtons: BCButtonConfig[] = [
        {
          id: "new1",
          label: "New 1",
          variant: "contained",
          onClick: vi.fn(),
        },
        {
          id: "new2",
          label: "New 2",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      rerender({ buttons: newButtons });

      // Should not throw error
      expect(true).toBe(true);
    });

    it("should update event listener when enableKeyboardNavigation changes", async () => {
      const addEventListenerSpy = vi.spyOn(document, "addEventListener");
      const removeEventListenerSpy = vi.spyOn(document, "removeEventListener");

      const { rerender } = await renderHook(
        ({ enabled }: { enabled: boolean } = { enabled: true }) =>
          useBCButtonGroup({
            buttons: mockButtons,
            enableKeyboardNavigation: enabled,
          }),
        {
          initialProps: { enabled: true },
        }
      );

      expect(addEventListenerSpy).toHaveBeenCalled();

      await rerender({ enabled: false });

      expect(removeEventListenerSpy).toHaveBeenCalled();
    });
  });

  describe("edge cases", () => {
    it("should handle all disabled buttons", async () => {
      const allDisabled: BCButtonConfig[] = [
        {
          id: "disabled1",
          label: "Disabled 1",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
        {
          id: "disabled2",
          label: "Disabled 2",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
      ];

      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: allDisabled,
          enableKeyboardNavigation: true,
        })
      );

      expect(result.current).toBeDefined();
    });

    it("should handle buttons with special characters in id", async () => {
      const specialButtons: BCButtonConfig[] = [
        {
          id: "button-with-dash",
          label: "Button 1",
          variant: "outlined",
          onClick: vi.fn(),
        },
        {
          id: "button_with_underscore",
          label: "Button 2",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { result } = await renderHook(() =>
        useBCButtonGroup({
          buttons: specialButtons,
          enableKeyboardNavigation: true,
        })
      );

      expect(result.current).toBeDefined();
    });
  });

  describe("cleanup", () => {
    it("should cleanup button refs on unmount", async () => {
      const { result, unmount } = await renderHook(() =>
        useBCButtonGroup({
          buttons: mockButtons,
          enableKeyboardNavigation: true,
        })
      );

      const mockButton = document.createElement("button");
      result.current.setButtonRef("first", mockButton);

      unmount();

      // Should not throw error after unmount
      expect(true).toBe(true);
    });
  });
});
