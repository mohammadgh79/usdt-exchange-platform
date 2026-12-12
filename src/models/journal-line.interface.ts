
import type { Types } from "mongoose";

export type JournalSide = "DEBIT" | "CREDIT";

export interface IJournalLine {
  entryId: Types.ObjectId;
  accountId: Types.ObjectId;
  side: JournalSide;
  currency: "TOMAN" | "USDT";
  amount: Types.Decimal128;
  baseAmountToman: Types.Decimal128;
  createdAt: Date;
  updatedAt: Date;
}
