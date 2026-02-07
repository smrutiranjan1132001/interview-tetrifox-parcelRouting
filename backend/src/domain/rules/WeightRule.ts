import { Rule, RuleResult } from "../Rule";
import { Parcel } from "../Parcel";

export class WeightRule implements Rule {
  constructor(
    private maxWeight: number,
    private department: string
  ) {}

  apply(parcel: Parcel): RuleResult | null {
    if (parcel.weight <= this.maxWeight) {
      return { department: this.department };
    }
    return null;
  }
}
