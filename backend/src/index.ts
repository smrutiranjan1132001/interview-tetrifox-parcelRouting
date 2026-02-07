import { Parcel } from "./domain/Parcel";
import { ParcelProcessor } from "./domain/ParcelProcessor";
import { WeightRule } from "./domain/rules/WeightRule";

const rules = [
  new WeightRule(1, "Mail"),
  new WeightRule(10, "Regular"),
  new WeightRule(Infinity, "Heavy")
];

const processor = new ParcelProcessor(rules);

const parcel = new Parcel(2, 500);
const result = processor.process(parcel);

console.log(result);
