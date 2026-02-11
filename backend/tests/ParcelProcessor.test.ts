import { Parcel } from "../src/domain/Parcel";
import { ParcelProcessor } from "../src/domain/ParcelProcessor";
import { WeightRule } from "../src/domain/rules/WeightRule";
import { InsuranceRule } from "../src/domain/rules/InsuranceRule";

describe("ParcelProcessor", () => {
  const rules = [
    new InsuranceRule(1000),
    new WeightRule(1, "Mail"),
    new WeightRule(10, "Regular"),
    new WeightRule(Infinity, "Heavy")
  ];

  const processor = new ParcelProcessor(rules);

  const testRecipient = {
    name: "Test User",
    city: "Test City"
  };

  it("routes parcel up to 1kg to Mail department", () => {
    const parcel = new Parcel(0.5, 100, testRecipient);
    const result = processor.process(parcel);

    expect(result.department).toBe("Mail");
    expect(result.approvals).toHaveLength(0);
  });

  it("routes parcel up to 10kg to Regular department", () => {
    const parcel = new Parcel(5, 200, testRecipient);
    const result = processor.process(parcel);

    expect(result.department).toBe("Regular");
  });

  it("routes parcel over 10kg to Heavy department", () => {
    const parcel = new Parcel(20, 300, testRecipient);
    const result = processor.process(parcel);

    expect(result.department).toBe("Heavy");
  });

  it("requires insurance approval for high-value parcels", () => {
    const parcel = new Parcel(2, 1500, testRecipient);
    const result = processor.process(parcel);

    expect(result.approvals).toContain("Insurance");
  });

  it("handles high-value heavy parcels correctly", () => {
    const parcel = new Parcel(15, 2000, testRecipient);
    const result = processor.process(parcel);

    expect(result.department).toBe("Heavy");
    expect(result.approvals).toContain("Insurance");
  });
});
