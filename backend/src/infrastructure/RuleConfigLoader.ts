import fs from "fs";
import path from "path";
import { Rule } from "../domain/Rule";
import { WeightRule } from "../domain/rules/WeightRule";
import { InsuranceRule } from "../domain/rules/InsuranceRule";
import { FragileRule } from "../domain/rules/FragileRule";

export class RuleConfigLoader {
  static loadRules(): Rule[] {
    const configPath = path.join(
      __dirname,
      "../../config/rules.json"
    );

    const raw = fs.readFileSync(configPath, "utf-8");
    const config = JSON.parse(raw);

    const rules: Rule[] = [];

    // Insurance rule
    rules.push(new InsuranceRule(config.insurance.threshold));

    // Weight rules
    for (const rule of config.weightRules) {
      const maxWeight =
        rule.maxWeight === "INF"
          ? Infinity
          : rule.maxWeight;

      rules.push(new WeightRule(maxWeight, rule.department));
    }

    // Fragile rule
    rules.push(new FragileRule(config.fragileLimit));

    return rules;
  }
}
