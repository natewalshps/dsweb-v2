import { describe, it, expect, vi, beforeEach } from "vitest";
import { resolveContrastText } from "./contrastText";
import * as MuiMaterial from "@mui/material";

// Mock getContrastRatio from MUI
vi.mock("@mui/material", async () => {
  const actual = await vi.importActual("@mui/material");
  return {
    ...actual,
    getContrastRatio: vi.fn(),
  };
});

describe("resolveContrastText", () => {
  const mockGetContrastRatio = vi.mocked(MuiMaterial.getContrastRatio);

  beforeEach(() => {
    mockGetContrastRatio.mockReset();
  });

  describe("Simple string value", () => {
    it("should return the string directly when given a simple string", () => {
      const result = resolveContrastText("#FFFFFF", "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
      // getContrastRatio should not be called for simple strings
      expect(mockGetContrastRatio).not.toHaveBeenCalled();
    });

    it("should return black when given as simple string", () => {
      const result = resolveContrastText("#000000", "#FFFFFF", "#000000");
      expect(result).toBe("#000000");
      expect(mockGetContrastRatio).not.toHaveBeenCalled();
    });

    it("should return any color string directly", () => {
      const customColor = "#FF5733";
      const result = resolveContrastText(customColor, "#002677", "#FFFFFF");
      expect(result).toBe(customColor);
      expect(mockGetContrastRatio).not.toHaveBeenCalled();
    });
  });

  describe("Object with thresholds - Contrast ratio >= 4", () => {
    it("should return color for threshold '4' when contrast ratio is 4 or higher", () => {
      mockGetContrastRatio.mockReturnValue(4.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#E0E0E0",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#002677", "#FFFFFF");
    });

    it("should return threshold '4' color for exactly 4.0 contrast ratio", () => {
      mockGetContrastRatio.mockReturnValue(4.0);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#E0E0E0",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
    });

    it("should return threshold '4' color for very high contrast ratio (7+)", () => {
      mockGetContrastRatio.mockReturnValue(7.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#E0E0E0",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
    });
  });

  describe("Object with thresholds - Contrast ratio >= 3 and < 4", () => {
    it("should return color for threshold '3' when contrast ratio is between 3 and 4", () => {
      mockGetContrastRatio.mockReturnValue(3.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#E0E0E0",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#E0E0E0");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#002677", "#FFFFFF");
    });

    it("should return threshold '3' color for exactly 3.0 contrast ratio", () => {
      mockGetContrastRatio.mockReturnValue(3.0);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#E0E0E0",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#E0E0E0");
    });
  });

  describe("Object with thresholds - Contrast ratio >= 2 and < 3", () => {
    it("should return color for threshold '2' when contrast ratio is between 2 and 3", () => {
      mockGetContrastRatio.mockReturnValue(2.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "2": "#767676",
        "3": "#E0E0E0",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#767676");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#002677", "#FFFFFF");
    });

    it("should return threshold '2' color for exactly 2.0 contrast ratio", () => {
      mockGetContrastRatio.mockReturnValue(2.0);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "2": "#767676",
        "3": "#E0E0E0",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#767676");
    });
  });

  describe("Object with thresholds - Contrast ratio >= 1 and < 2", () => {
    it("should return color for threshold '1' when contrast ratio is between 1 and 2", () => {
      mockGetContrastRatio.mockReturnValue(1.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#323334");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#002677", "#FFFFFF");
    });

    it("should return threshold '1' color for exactly 1.0 contrast ratio", () => {
      mockGetContrastRatio.mockReturnValue(1.0);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#323334");
    });
  });

  describe("Object with thresholds - Contrast ratio < 1", () => {
    it("should return color for threshold '0' when contrast ratio is below 1", () => {
      mockGetContrastRatio.mockReturnValue(0.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#4B4D4F");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#002677", "#FFFFFF");
    });

    it("should return threshold '0' color for very low contrast ratio (0.1)", () => {
      mockGetContrastRatio.mockReturnValue(0.1);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#4B4D4F");
    });
  });

  describe("Fallback behavior", () => {
    it("should fallback to threshold '0' when no matching threshold is found", () => {
      mockGetContrastRatio.mockReturnValue(5.0);

      // Only has "0" defined
      const contrastTextValue = {
        "0": "#4B4D4F",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#4B4D4F");
    });

    it("should fallback to threshold '1' when '0' is not defined", () => {
      mockGetContrastRatio.mockReturnValue(0.5);

      // Only has "1" defined
      const contrastTextValue = {
        "1": "#323334",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#323334");
    });

    it("should fallback to '#FFFFFF' when no thresholds are defined", () => {
      mockGetContrastRatio.mockReturnValue(3.5);

      // Empty object
      const contrastTextValue = {};

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
    });

    it("should use '#FFFFFF' as last resort when neither '0' nor '1' are defined", () => {
      mockGetContrastRatio.mockReturnValue(0.5);

      const contrastTextValue = {
        "3": "#E0E0E0",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
    });
  });

  describe("Partial threshold definitions", () => {
    it("should work with only some thresholds defined", () => {
      mockGetContrastRatio.mockReturnValue(3.8);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "3": "#FFFFFF",
        // Missing "1", "2", "4"
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
    });

    it("should skip to next available threshold when preferred is missing", () => {
      mockGetContrastRatio.mockReturnValue(2.5);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        // Missing "2"
        "3": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#323334");
    });
  });

  describe("Edge cases and boundary conditions", () => {
    it("should handle contrast ratio of exactly 0", () => {
      mockGetContrastRatio.mockReturnValue(0);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#4B4D4F");
    });

    it("should handle very large contrast ratio (21 - maximum)", () => {
      mockGetContrastRatio.mockReturnValue(21);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "4": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#000000", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
    });

    it("should handle same colors for main and background", () => {
      mockGetContrastRatio.mockReturnValue(1.0);

      const contrastTextValue = {
        "0": "#4B4D4F",
        "1": "#323334",
        "3": "#FFFFFF",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#002677");
      expect(result).toBe("#323334");
    });
  });

  describe("Real-world color scenarios", () => {
    it("should handle dark blue on white (high contrast)", () => {
      mockGetContrastRatio.mockReturnValue(10.5);

      const contrastTextValue = {
        "0": "#999999",
        "1": "#666666",
        "3": "#333333",
        "4": "#000000",
      };

      const result = resolveContrastText(contrastTextValue, "#002677", "#FFFFFF");
      expect(result).toBe("#000000");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#002677", "#FFFFFF");
    });

    it("should handle light gray on white (low contrast)", () => {
      mockGetContrastRatio.mockReturnValue(1.2);

      const contrastTextValue = {
        "0": "#FFFFFF",
        "1": "#E0E0E0",
        "3": "#999999",
        "4": "#666666",
      };

      const result = resolveContrastText(contrastTextValue, "#E0E0E0", "#FFFFFF");
      expect(result).toBe("#E0E0E0");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#E0E0E0", "#FFFFFF");
    });

    it("should handle brand color scenarios with multiple thresholds", () => {
      mockGetContrastRatio.mockReturnValue(4.5);

      const contrastTextValue = {
        "0": "#4B4D4F", // Very low contrast - dark gray
        "1": "#323334", // Low contrast - darker gray
        "3": "#E0E0E0", // Medium contrast - light gray
        "4": "#FFFFFF", // High contrast - white
      };

      const result = resolveContrastText(contrastTextValue, "#0066CC", "#FFFFFF");
      expect(result).toBe("#FFFFFF");
      expect(mockGetContrastRatio).toHaveBeenCalledWith("#0066CC", "#FFFFFF");
    });
  });
});
