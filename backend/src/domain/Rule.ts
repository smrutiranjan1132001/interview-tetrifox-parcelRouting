import { Parcel } from "./Parcel";

export interface RuleResult {
  department?: string;
  approvalRequired?: string;
  flag?: string;
}

export interface Rule {
  apply(parcel: Parcel): RuleResult | null;
}
