import { Parcel } from "./domain/Parcel";
import { ParcelProcessor } from "./domain/ParcelProcessor";
import { RuleConfigLoader } from "./infrastructure/RuleConfigLoader";

const rules = RuleConfigLoader.loadRules();
const processor = new ParcelProcessor(rules);

const parcel = new Parcel(5, 1200, { name: "Alice", city: "Wonderland" });
const result = processor.process(parcel);

console.log(result);
