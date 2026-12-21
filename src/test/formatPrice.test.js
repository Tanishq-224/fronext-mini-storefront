
import { describe, it, expect } from "vitest";
import { formatPrice } from "../utils/formatPrice";

describe("formatPrice", () => {
  it("formats minor units into KZ currency", () => {
    expect(formatPrice(236250)).toBe("2,362.50 KZ");
  });

  it("handles zero correctly", () => {
    expect(formatPrice(0)).toBe("0.00 KZ");
  });

  it("handles invalid values safely", () => {
    expect(formatPrice(null)).toBe("0.00 KZ");
  });
});
