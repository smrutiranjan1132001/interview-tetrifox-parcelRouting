export interface Recipient {
  name: string;
  city: string;
}

export class Parcel {
  constructor(
    public weight: number,
    public value: number,
    public recipient: Recipient
  ) {}
}
