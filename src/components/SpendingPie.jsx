import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { Tag } from "lucide-react";
import { getSpendingBreakdown, formatCurrency } from "../lib/financeUtils";

export default function SpendingPie({ transactions }) {
  const data = getSpendingBreakdown(transactions);
  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#ec489a",
    "#06b6d4",
  ];
  if (!data.length)
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 text-center text-gray-500">
        No expense data
      </div>
    );
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
        <Tag className="text-amber-500" size={20} /> Spending Breakdown
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label={({ category, percent }) =>
              `${category} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((_, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatCurrency(v)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
