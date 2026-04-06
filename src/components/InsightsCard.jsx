import React from "react";
import { Shield } from "lucide-react";
import {
  getHighestSpendingCategory,
  getMonthlyComparison,
  getTotalExpenses,
  formatCurrency,
} from "../lib/financeUtils";

export default function InsightsCard({ transactions }) {
  const highest = getHighestSpendingCategory(transactions);
  const comparison = getMonthlyComparison(transactions);
  const totalExp = getTotalExpenses(transactions);
  return (
    <div className="bg-linear-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-md p-5">
      <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
        <Shield className="text-yellow-500" size={20} /> Smart Insights
      </h3>
      <div className="space-y-3">
        {highest && (
          <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
            <span>🔥 Highest spending:</span>
            <span className="font-bold">
              {highest.category} ({formatCurrency(highest.amount)})
            </span>
          </div>
        )}
        <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
          <span>📊 Monthly change:</span>
          <span
            className={`font-bold ${comparison.percentChange > 0 ? "text-rose-500" : comparison.percentChange < 0 ? "text-green-500" : ""}`}
          >
            {comparison.percentChange > 0
              ? `↑ +${comparison.percentChange.toFixed(1)}%`
              : comparison.percentChange < 0
                ? `↓ ${comparison.percentChange.toFixed(1)}%`
                : "↔️ stable"}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span>💸 Total expenses:</span>
          <span className="font-bold">{formatCurrency(totalExp)}</span>
        </div>
        {comparison.current > 0 && (
          <div className="text-xs text-gray-500 mt-2">
            vs last month: {formatCurrency(comparison.previous)}
          </div>
        )}
      </div>
    </div>
  );
}
