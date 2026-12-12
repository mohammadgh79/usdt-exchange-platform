
import type { Types } from "mongoose";

export type AccountType =
  | "ASSET"
  | "LIABILITY"
  | "EQUITY"
  | "REVENUE"
  | "EXPENSE";

export type AccountCurrency = "TOMAN" | "USDT";

export type NormalBalance = "DEBIT" | "CREDIT";

export interface IAccount {
  code: string;
  name: string;
  type: AccountType;
  currency: AccountCurrency;
  normalBalance: NormalBalance;
  isSystem: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
