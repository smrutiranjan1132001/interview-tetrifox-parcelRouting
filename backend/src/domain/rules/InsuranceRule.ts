import { Rule, RuleResult } from "../Rule";
import { Parcel } from "../Parcel";

export class InsuranceRule implements Rule {
  constructor(private threshold: number) {}

  apply(parcel: Parcel): RuleResult | null {
    if (parcel.value > this.threshold) {
      return { approvalRequired: "Insurance" };
    }
    return null;
  }
}
