import { Schema, model } from "mongoose";


export interface IPriceHistory {
  price: number;
   createdAt:Date;
   updatedAt:Date;
}


const priceHistorySchema = new Schema<IPriceHistory>(
  {
    price: {
      type: Number,
      required: true,
      min: 1,
     

    },
  },
  {
    timestamps: true,
  },
);


export const PriceHistory = model<IPriceHistory>(
  "PriceHistory",
  priceHistorySchema,
);