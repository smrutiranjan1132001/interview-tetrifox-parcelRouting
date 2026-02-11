import { Rule, RuleResult } from "../Rule";
import { Parcel } from "../Parcel";

export class FragileRule implements Rule {
    constructor(private fragileLimit: number) {}
  apply(parcel: Parcel): RuleResult | null {
    const isFragile = parcel.weight * parcel.value > this.fragileLimit;

    if (isFragile) {
      return { flag: "Fragile" };
    }

    return null;
  }
}
