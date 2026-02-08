import express from "express";
import cors from "cors";
import { XmlParser } from "./infrastructure/XmlParser";
import { RuleConfigLoader } from "./infrastructure/RuleConfigLoader";
import { ParcelProcessor } from "./domain/ParcelProcessor";
import path from "path";

const app = express();
app.use(cors());

app.post("/process-parcels", async (_req, res) => {
  try {
    const xmlPath = path.join(
      process.cwd(),
      "..",
      "Container_68465468.xml"
    );

    const parcels = await XmlParser.parseFile(xmlPath);
    const rules = RuleConfigLoader.loadRules();
    const processor = new ParcelProcessor(rules);

    const response = parcels.map((parcel) => {
      const routing = processor.process(parcel);

      return {
        recipient: parcel.recipient,
        weight: parcel.weight,
        value: parcel.value,
        routing
      };
    });

    res.json(response);
  } catch (err) {
    console.error("Processing error:", err);
    res.status(500).json({ error: "Failed to process parcels" });
  }
});



export default app;
