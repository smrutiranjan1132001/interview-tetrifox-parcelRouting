import { Parcel } from "./Parcel";

export interface RuleResult {
  department?: string;
  approvalRequired?: string;
}

export interface Rule {
  apply(parcel: Parcel): RuleResult | null;
}
