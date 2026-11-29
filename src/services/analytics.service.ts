
import { Transaction } from "../models/transaction.model.js";
import { User } from "../models/user.model.js";

export const getAdminAnalyticsOverview = async () => {
  const [totalUsers, totalTransactions, transactionsByType, transactionsByStatus] =
    await Promise.all([
      User.countDocuments(),

      Transaction.countDocuments(),

      Transaction.aggregate([
        {
          $group: {
            _id: "$type",
            count: { $sum: 1 },
            completedCount: {
              $sum: {
                $cond: [{ $eq: ["$status", "COMPLETED"] }, 1, 0],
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
        { $sort: { _id: 1 } },
      ]),

      Transaction.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

  return {
    totalUsers,
    totalTransactions,
    transactionsByType,
    transactionsByStatus,
  };
};

export const getAdminTransactionAnalytics = async (
  fromDate: Date,
  toDate: Date,
) => {
  const [transactionsByDayAndType, transactionsByStatus] =
    await Promise.all([
      Transaction.aggregate([
        {
          $match: {
            createdAt: {
              $gte: fromDate,
              $lt: toDate,
            },
          },
        },
        {
          $group: {
            _id: {
              date: {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: "$createdAt",
                  timezone: "UTC",
                },
              },
              type: "$type",
            },
            count: { $sum: 1 },
            completedCount: {
              $sum: {
                $cond: [
                  { $eq: ["$status", "COMPLETED"] },
                  1,
                  0,
                ],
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
            "_id.date": 1,
            "_id.type": 1,
          },
        },
      ]),

      Transaction.aggregate([
        {
          $match: {
            createdAt: {
              $gte: fromDate,
              $lt: toDate,
            },
          },
        },
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
        {
          $sort: {
            _id: 1,
          },
        },
      ]),
    ]);

  return {
    transactionsByDayAndType,
    transactionsByStatus,
  };
};
