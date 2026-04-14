import type { Category, backendInterface } from "../backend.d.ts";
import { Principal } from "@icp-sdk/core/principal";

const mockUserId = Principal.anonymous();

// Enum-compatible category values (cast via unknown to satisfy the enum type)
function cat(c: string): Category {
  return c as unknown as Category;
}

export const mockBackend: backendInterface = {
  addTransaction: async (input) => ({
    id: BigInt(99),
    userId: mockUserId,
    date: input.date,
    description: input.description,
    category: input.category,
    amount: input.amount,
  }),

  deleteTransaction: async () => true,

  getCurrentBalance: async () => 843.5,

  getIncome: async () => 1500,

  getMonthlySummary: async () => ({
    totalSpending: 656.5,
    byCategory: [
      { category: cat("Food"), total: 185.4 },
      { category: cat("Transport"), total: 92.0 },
      { category: cat("Entertainment"), total: 120.0 },
      { category: cat("Education"), total: 159.1 },
      { category: cat("Shopping"), total: 100.0 },
    ],
  }),

  getTransactionsByMonth: async () => [
    {
      id: BigInt(1),
      userId: mockUserId,
      date: BigInt(Date.now() - 1 * 86400000) * BigInt(1000000),
      description: "Campus Café",
      category: cat("Food"),
      amount: 12.5,
    },
    {
      id: BigInt(2),
      userId: mockUserId,
      date: BigInt(Date.now() - 2 * 86400000) * BigInt(1000000),
      description: "Monthly Bus Pass",
      category: cat("Transport"),
      amount: 46.0,
    },
    {
      id: BigInt(3),
      userId: mockUserId,
      date: BigInt(Date.now() - 3 * 86400000) * BigInt(1000000),
      description: "Spotify Premium",
      category: cat("Entertainment"),
      amount: 9.99,
    },
    {
      id: BigInt(4),
      userId: mockUserId,
      date: BigInt(Date.now() - 4 * 86400000) * BigInt(1000000),
      description: "Textbook — Organic Chemistry",
      category: cat("Education"),
      amount: 74.99,
    },
    {
      id: BigInt(5),
      userId: mockUserId,
      date: BigInt(Date.now() - 5 * 86400000) * BigInt(1000000),
      description: "H&M Winter Jacket",
      category: cat("Shopping"),
      amount: 59.0,
    },
    {
      id: BigInt(6),
      userId: mockUserId,
      date: BigInt(Date.now() - 6 * 86400000) * BigInt(1000000),
      description: "Grocery Run",
      category: cat("Food"),
      amount: 38.7,
    },
  ],

  updateIncome: async () => undefined,
};
