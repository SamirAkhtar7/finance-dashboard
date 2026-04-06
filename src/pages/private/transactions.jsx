// TransactionsPage.jsx
import React, { useContext, useState } from "react";
import { useTransactions } from "../../context/TransactionsContext";
import { useRole } from "../../context/RoleContext";
import { useTheme } from "../../context/ThemeContext";
import { exportToCSV, formatCurrency } from "../../lib/financeUtils";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

// Reuse the same modal and table components (or import them)
// For clarity, we'll redefine them here (they can be moved to a shared components folder)
const TransactionModal = ({ isOpen, onClose, onSave, initialTx, title }) => {
  const [form, setForm] = React.useState(
    initialTx || {
      date: new Date().toISOString().slice(0, 10),
      amount: "",
      category: "Food",
      type: "expense",
      description: "",
    },
  );

  React.useEffect(() => {
    if (initialTx) setForm(initialTx);
    else
      setForm({
        date: new Date().toISOString().slice(0, 10),
        amount: "",
        category: "Food",
        type: "expense",
        description: "",
      });
  }, [initialTx, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || form.amount <= 0) return;
    onSave({ ...form, amount: parseFloat(form.amount) });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
            >
              {form.type === "income" ? (
                <>
                  <option>Salary</option>
                  <option>Freelance</option>
                  <option>Other Income</option>
                </>
              ) : (
                <>
                  <option>Food</option>
                  <option>Transport</option>
                  <option>Shopping</option>
                  <option>Bills</option>
                  <option>Entertainment</option>
                  <option>Healthcare</option>
                  <option>Other Expense</option>
                </>
              )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <input
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
              placeholder="e.g., Groceries"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
          >
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

const TransactionsTable = ({ transactions, onEdit, onDelete, canEdit }) => {
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
    search: "",
  });
  const [sortBy, setSortBy] = useState({ field: "date", order: "desc" });

  const filtered = React.useMemo(() => {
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
          <input
            type="text"
            placeholder="Search..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="px-3 py-2 border rounded-xl dark:bg-gray-700 dark:border-gray-600"
          />
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="px-3 py-2 border rounded-xl dark:bg-gray-700"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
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
            Date{" "}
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
            Amount{" "}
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
          No transactions match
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
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      tx.type === "income"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
                    }`}
                  >
                    {tx.type}
                  </span>
                </td>
                <td
                  className={`text-right font-semibold ${
                    tx.type === "income" ? "text-green-600" : "text-rose-600"
                  }`}
                >
                  {formatCurrency(tx.amount)}
                </td>
                {canEdit && (
                  <td className="text-center">
                    <button
                      onClick={() => onEdit(tx)}
                      className="text-blue-500 hover:text-blue-700 mx-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(tx.id)}
                      className="text-red-500 hover:text-red-700 mx-1"
                    >
                      Delete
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
};

// Main Transactions Page Component
export default function TransactionsPage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } =
    useTransactions();
  const { role, setRole } = useRole();
  const { dark, setDark } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const canEdit = role === "admin";

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTx(null);
    setModalOpen(true);
  };

  const handleSave = (txData) => {
    if (editingTx) {
      updateTransaction(editingTx.id, txData);
    } else {
      addTransaction(txData);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) {
      deleteTransaction(id);
    }
  };

  const handleExport = () => {
    exportToCSV(transactions);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar darkMode={dark} setDarkMode={setDark} />
      <div className="ml-20 md:ml-64 transition-all duration-300">
        <Navbar
          role={role}
          setRole={setRole}
          dark={dark}
          setDark={setDark}
          canEdit={canEdit}
          onAdd={handleAdd}
          onExport={handleExport}
        />
        <main className="p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              All Transactions
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Manage and track every financial entry
            </p>
          </div>
          <TransactionsTable
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEdit={canEdit}
          />
        </main>
        <TransactionModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          initialTx={editingTx}
          title={editingTx ? "Edit Transaction" : "New Transaction"}
        />
      </div>
    </div>
  );
}
