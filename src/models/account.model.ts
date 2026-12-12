
import { Schema, model } from "mongoose";
import type { IAccount } from "./account.interface.js";

const accountSchema = new Schema<IAccount>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      immutable: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "ASSET",
        "LIABILITY",
        "EQUITY",
        "REVENUE",
        "EXPENSE",
      ],
      required: true,
    },

    currency: {
      type: String,
      enum: ["TOMAN", "USDT"],
      required: true,
    },

    normalBalance: {
      type: String,
      enum: ["DEBIT", "CREDIT"],
      required: true,
    },

    isSystem: {
      type: Boolean,
      default: false,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Account = model<IAccount>(
  "Account",
  accountSchema,
);
