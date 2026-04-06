import React, { useMemo, useState, useEffect } from "react";
import { X } from "lucide-react";
import { TransactionCategory, TransactionType } from "../lib/financeUtils";

export default function TransactionModal({
  isOpen,
  onClose,
  onSave,
  initialTx,
  title,
}) {
  const defaultForm = useMemo(
    () =>
      initialTx || {
        date: new Date().toISOString().slice(0, 10),
        amount: "",
        category: TransactionCategory.FOOD,
        type: TransactionType.EXPENSE,
        description: "",
      },
    [initialTx],
  );

  const [form, setForm] = useState(() => defaultForm);

  useEffect(() => {
    if (!isOpen) return;
    setForm(defaultForm);
  }, [isOpen, defaultForm]);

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
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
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
              <option value={TransactionType.EXPENSE}>Expense</option>
              <option value={TransactionType.INCOME}>Income</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
            >
              {form.type === TransactionType.INCOME ? (
                <>
                  <option>{TransactionCategory.SALARY}</option>
                  <option>{TransactionCategory.FREELANCE}</option>
                  <option>{TransactionCategory.OTHER_INCOME}</option>
                </>
              ) : (
                <>
                  <option>{TransactionCategory.FOOD}</option>
                  <option>{TransactionCategory.TRANSPORT}</option>
                  <option>{TransactionCategory.SHOPPING}</option>
                  <option>{TransactionCategory.BILLS}</option>
                  <option>{TransactionCategory.ENTERTAINMENT}</option>
                  <option>{TransactionCategory.HEALTHCARE}</option>
                  <option>{TransactionCategory.OTHER_EXPENSE}</option>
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
}
