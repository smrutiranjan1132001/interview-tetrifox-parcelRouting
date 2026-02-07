import fs from "fs";
import { parseStringPromise } from "xml2js";
import { Parcel } from "../domain/Parcel";

export class XmlParser {
  static async parseFile(filePath: string): Promise<Parcel[]> {
    const xmlData = fs.readFileSync(filePath, "utf-8");
    const parsed = await parseStringPromise(xmlData);

    let parcelNodes = parsed.Container.parcels[0].Parcel;

    if (!Array.isArray(parcelNodes)) {
      parcelNodes = [parcelNodes];
    }

    return parcelNodes.map((node: any) => {
      const weight = parseFloat(node.Weight[0]);
      const value = parseFloat(node.Value[0]);

      const recipientName = node.Receipient[0].Name[0];
      const city = node.Receipient[0].Address[0].City[0];

      return new Parcel(weight, value, {
        name: recipientName,
        city
      });
    });
  }
}
