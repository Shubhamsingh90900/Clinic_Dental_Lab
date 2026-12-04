import { describe, expect, it } from "vitest";
import { validateInquiry, type Inquiry } from "./inquiry";
const valid: Inquiry = {
  name: "Dr Sharma",
  clinic: "Smile Dental",
  phone: "9876543210",
  email: "doctor@example.com",
  type: "Lab Case",
  message: "Three zirconia crowns",
};
describe("Inquiry validation", () => {
  it("accepts a complete case inquiry", () => expect(validateInquiry(valid)).toEqual({}));
  it.each(["name", "clinic", "message"] as const)("requires %s", (key) =>
    expect(validateInquiry({ ...valid, [key]: "" })[key]).toBeDefined(),
  );
  it("requires a ten-digit phone", () =>
    expect(validateInquiry({ ...valid, phone: "12345" }).phone).toBeDefined());
  it("rejects invalid email", () =>
    expect(validateInquiry({ ...valid, email: "doctor" }).email).toBeDefined());
  it("limits inquiry type to the three specified options", () => {
    expect(validateInquiry({ ...valid, type: "Other" }).type).toBeDefined();
    for (const type of ["Tool Supply", "Lab Case", "Pickup Request"])
      expect(validateInquiry({ ...valid, type }).type).toBeUndefined();
  });
});
