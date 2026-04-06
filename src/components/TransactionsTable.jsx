import React, { useState, useMemo } from "react";
import {
  Search,
  Calendar,
  DollarSign,
  AlertCircle,
  Edit,
  Trash2,
} from "lucide-react";
import { TransactionType, formatCurrency } from "../lib/financeUtils";

export default function TransactionsTable({
  transactions,
  onEdit,
  onDelete,
  canEdit,
}) {
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
    search: "",
  });
  const [sortBy, setSortBy] = useState({ field: "date", order: "desc" });

  const filtered = useMemo(() => {
    let result = [...transactions];
    if (filters.type !== "all")
      result = result.filter((t) => t.type === filters.type);
    if (filters.category !== "all")
      result = result.filter((t) => t.category === filters.category);
    if (filters.search)
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          t.category.toLowerCase().includes(filters.search.toLowerCase()),
      );
    result.sort((a, b) => {
      let aVal = sortBy.field === "date" ? new Date(a.date) : a[sortBy.field];
      let bVal = sortBy.field === "date" ? new Date(b.date) : b[sortBy.field];
      if (typeof aVal === "number")
        return sortBy.order === "asc" ? aVal - bVal : bVal - aVal;
      return sortBy.order === "asc"
        ? aVal > bVal
          ? 1
          : -1
        : aVal < bVal
          ? 1
          : -1;
    });
    return result;
  }, [transactions, filters, sortBy]);

  const uniqueCategories = [...new Set(transactions.map((t) => t.category))];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 overflow-x-auto">
      <div className="flex flex-wrap gap-3 justify-between items-center mb-5">
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              className="pl-9 pr-3 py-2 border rounded-xl dark:bg-gray-700 dark:border-gray-600 w-40"
            />
          </div>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="px-3 py-2 border rounded-xl dark:bg-gray-700"
          >
            <option value="all">All types</option>
            <option value={TransactionType.INCOME}>Income</option>
            <option value={TransactionType.EXPENSE}>Expense</option>
          </select>
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
            className="px-3 py-2 border rounded-xl dark:bg-gray-700"
          >
            <option value="all">All categories</option>
            {uniqueCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() =>
              setSortBy({
                field: "date",
                order:
                  sortBy.field === "date" && sortBy.order === "asc"
                    ? "desc"
                    : "asc",
              })
            }
            className="px-3 py-2 border rounded-xl flex items-center gap-1"
          >
            <Calendar size={16} /> Date{" "}
            {sortBy.field === "date"
              ? sortBy.order === "asc"
                ? "↑"
                : "↓"
              : ""}
          </button>
          <button
            onClick={() =>
              setSortBy({
                field: "amount",
                order:
                  sortBy.field === "amount" && sortBy.order === "asc"
                    ? "desc"
                    : "asc",
              })
            }
            className="px-3 py-2 border rounded-xl flex items-center gap-1"
          >
            <DollarSign size={16} /> Amount{" "}
            {sortBy.field === "amount"
              ? sortBy.order === "asc"
                ? "↑"
                : "↓"
              : ""}
          </button>
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <AlertCircle className="mx-auto mb-2" size={40} />
          <p>No transactions match</p>
        </div>
      ) : (
        <table className="min-w-full text-sm">
          <thead className="border-b dark:border-gray-700">
            <tr>
              <th className="text-left py-3">Date</th>
              <th className="text-left">Description</th>
              <th className="text-left">Category</th>
              <th className="text-left">Type</th>
              <th className="text-right">Amount</th>
              {canEdit && <th className="text-center">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((tx) => (
              <tr
                key={tx.id}
                className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
              >
                <td className="py-3">
                  {new Date(tx.date).toLocaleDateString()}
                </td>
                <td>{tx.description}</td>
                <td>
                  <span className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-xs">
                    {tx.category}
                  </span>
                </td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${tx.type === TransactionType.INCOME ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"}`}
                  >
                    {tx.type}
                  </span>
                </td>
                <td
                  className={`text-right font-semibold ${tx.type === TransactionType.INCOME ? "text-green-600" : "text-rose-600"}`}
                >
                  {formatCurrency(tx.amount)}
                </td>
                {canEdit && (
                  <td className="text-center">
                    <button
                      onClick={() => onEdit(tx)}
                      className="text-blue-500 hover:text-blue-700 mx-1"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(tx.id)}
                      className="text-red-500 hover:text-red-700 mx-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
