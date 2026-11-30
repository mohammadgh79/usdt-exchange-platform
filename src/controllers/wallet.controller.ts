import type { Response } from "express";
import type { AuthRequest } from "../middlewares/auth.middlewares.js";
import { Wallet } from "../models/wallet.model.js";
import { Transaction } from "../models/transaction.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";
import { Types } from "mongoose";
import { transactionPaginationSchema } from "../validators/transaction-query.validator.js";


export const getWallet = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      throw new AppError("دسترسی غیرمجاز", 401);
    }

    const userId = new Types.ObjectId(req.user.id);

    const wallet = await Wallet.findOne({ userId });

    if (!wallet) {
      throw new AppError("کیف پول حساب کاربری یافت نشد", 500);
    }

    return res.json({
      _id: wallet._id,
      userId: wallet.userId,
      amountToman: wallet.amountToman.toString(),
      amountUSDT: wallet.amountUSDT.toString(),
      transactions: wallet.transactions,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
    });
  },
);



export const getTransactions = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      throw new AppError("دسترسی غیرمجاز", 401);
    }

    const userId = new Types.ObjectId(req.user.id);

   const parsedQuery = transactionPaginationSchema.safeParse(req.query);

if (!parsedQuery.success) {
  throw new AppError("پارامترهای صفحه‌بندی نامعتبر هستند", 400);
}

const { page, limit } = parsedQuery.data;
const skip = (page - 1) * limit;

    const transactions = await Transaction.find({
      userId: userId,
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Transaction.countDocuments({
      userId: userId,
    });

    const totalPages = Math.ceil(total / limit);

    res.json({
      transactions,

      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  },
);


export const getDailySummary = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      throw new AppError("دسترسی غیرمجاز", 401);
    }

    const userId = new Types.ObjectId(req.user.id);

    // استفاده از UTC برای هماهنگی با گزارش‌های ادمین
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);

    const startOfTomorrow = new Date(startOfDay);
    startOfTomorrow.setUTCDate(startOfTomorrow.getUTCDate() + 1);

    const summary = await Transaction.aggregate([
      {
        $match: {
          userId,
          createdAt: {
            $gte: startOfDay,
            $lt: startOfTomorrow,
          },
        },
      },
      {
        $group: {
          _id: "$type",

          count: {
            $sum: 1,
          },

          completedCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "COMPLETED"] }, 1, 0],
            },
          },

          pendingCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "PENDING"] }, 1, 0],
            },
          },

          processingCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "PROCESSING"] }, 1, 0],
            },
          },

          rejectedCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "REJECTED"] }, 1, 0],
            },
          },

          failedCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "FAILED"] }, 1, 0],
            },
          },

          cancelledCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "CANCELLED"] }, 1, 0],
            },
          },

          completedAmountToman: {
            $sum: {
              $cond: [
                { $eq: ["$status", "COMPLETED"] },
                "$amountToman",
                0,
              ],
            },
          },

          completedAmountUSDT: {
            $sum: {
              $cond: [
                { $eq: ["$status", "COMPLETED"] },
                "$amountUSDT",
                0,
              ],
            },
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    res.json({
      summary,
    });
  },
);

