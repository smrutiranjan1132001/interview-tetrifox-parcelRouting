import { Parcel } from "./Parcel";
import { Rule } from "./Rule";

export class ParcelProcessor{
    constructor (private rules : Rule[]){}

    process(parcel : Parcel){
        let department : string | null = null;
        const approvals : string[] = [];
        const flags: string[] = [];

        for(const rule of this.rules){
            const result = rule.apply(parcel);
            if(!result){
                continue;
            }

            if(result.department && !department){
                department = result.department;
            }

            if(result.approvalRequired){
                approvals.push(result.approvalRequired)
            }

            if(result.flag){
                flags.push(result.flag);
            }
        }
        return {
            department,
            approvals,
            flags
        };
    }
}