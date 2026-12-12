
import { Schema, model } from "mongoose";
import type { IJournalEntry } from "./journal-entry.interface.js";

const journalEntrySchema = new Schema<IJournalEntry>(
  {
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "Transaction",
      required: true,
      unique: true,
      immutable: true,
    },

    sourceType: {
      type: String,
      enum: ["BUY", "SELL", "DEPOSIT", "WITHDRAW"],
      required: true,
      immutable: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    totalDebitToman: {
      type: Schema.Types.Decimal128,
      required: true,
    },

    totalCreditToman: {
      type: Schema.Types.Decimal128,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const JournalEntry = model<IJournalEntry>(
  "JournalEntry",
  journalEntrySchema,
);
