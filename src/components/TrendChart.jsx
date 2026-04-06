import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { getMonthlyBalanceTrend, formatCurrency } from "../lib/financeUtils";

export default function TrendChart({ transactions }) {
  const data = getMonthlyBalanceTrend(transactions);
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
        <TrendingUp className="text-indigo-500" size={20} /> Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(v) => formatCurrency(v)} />
          <Tooltip formatter={(v) => formatCurrency(v)} />
          <Legend />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r: 4 }}
            name="Cumulative Balance"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
