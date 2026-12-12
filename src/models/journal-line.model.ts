
import { Schema, model } from "mongoose";
import type { IJournalLine } from "./journal-line.interface.js";

const journalLineSchema = new Schema<IJournalLine>(
  {
    entryId: {
      type: Schema.Types.ObjectId,
      ref: "JournalEntry",
      required: true,
      immutable: true,
    },

    accountId: {
      type: Schema.Types.ObjectId,
      ref: "Account",
      required: true,
      immutable: true,
    },

    side: {
      type: String,
      enum: ["DEBIT", "CREDIT"],
      required: true,
    },

    currency: {
      type: String,
      enum: ["TOMAN", "USDT"],
      required: true,
    },

    amount: {
      type: Schema.Types.Decimal128,
      required: true,
    },

    baseAmountToman: {
      type: Schema.Types.Decimal128,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

journalLineSchema.index({ entryId: 1 });

journalLineSchema.index({ accountId: 1, createdAt: -1 });

export const JournalLine = model<IJournalLine>(
  "JournalLine",
  journalLineSchema,
);
