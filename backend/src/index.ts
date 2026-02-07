import { Parcel } from "./domain/Parcel";
import { ParcelProcessor } from "./domain/ParcelProcessor";
import { WeightRule } from "./domain/rules/WeightRule";
import { InsuranceRule } from "./domain/rules/InsuranceRule";

const rules = [
  new InsuranceRule(1000),
  new WeightRule(1, "Mail"),
  new WeightRule(10, "Regular"),
  new WeightRule(Infinity, "Heavy")
];

const processor = new ParcelProcessor(rules);

// Case: high value + medium weight
const parcel = new Parcel(5, 1200);
const result = processor.process(parcel);

console.log(result);
