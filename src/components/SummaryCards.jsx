import React from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import {
  getBalance,
  getTotalIncome,
  getTotalExpenses,
  formatCurrency,
} from "../lib/financeUtils";

export default function SummaryCards({ transactions }) {
  const balance = getBalance(transactions);
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 card-hover border-l-4 border-blue-500">
        <div className="flex items-center justify-between">
          <Wallet className="text-blue-500" size={28} />
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total Balance
          </span>
        </div>
        <p className="text-3xl font-bold mt-3">{formatCurrency(balance)}</p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 card-hover border-l-4 border-green-500">
        <div className="flex items-center justify-between">
          <TrendingUp className="text-green-500" size={28} />
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Income
          </span>
        </div>
        <p className="text-3xl font-bold mt-3 text-green-600 dark:text-green-400">
          +{formatCurrency(income)}
        </p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 card-hover border-l-4 border-rose-500">
        <div className="flex items-center justify-between">
          <TrendingDown className="text-rose-500" size={28} />
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Expenses
          </span>
        </div>
        <p className="text-3xl font-bold mt-3 text-rose-600 dark:text-rose-400">
          -{formatCurrency(expenses)}
        </p>
      </div>
    </div>
  );
}
