import React, { useState } from "react";
import SummaryCards from "../../components/SummaryCards";
import TrendChart from "../../components/TrendChart";
import SpendingPie from "../../components/SpendingPie";
import TransactionsTable from "../../components/TransactionsTable";
import InsightsCard from "../../components/InsightsCard";
import TransactionModal from "../../components/TransactionModal";
import { useTransactions } from "../../context/TransactionsContext";
import { useRole } from "../../context/RoleContext";

export default function DashboardPage() {
  const {
    transactions,
    loading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions();
  const { role } = useRole();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [prefillTx, setPrefillTx] = useState(null);
  const canEdit = role === "admin";

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setPrefillTx(null);
    setModalOpen(true);
  };
  const handleAdd = () => {
    setEditingTx(null);
    setPrefillTx(null);
    setModalOpen(true);
  };
  const handleAddSpending = () => {
    setEditingTx(null);
    setPrefillTx({
      date: new Date().toISOString().slice(0, 10),
      amount: "",
      category: "Food",
      type: "expense",
      description: "",
    });
    setModalOpen(true);
  };
  const handleSave = (txData) => {
    if (editingTx && editingTx.id) updateTransaction(editingTx.id, txData);
    else addTransaction(txData);
  };
  const handleDelete = (id) => {
    if (window.confirm("Delete transaction?")) deleteTransaction(id);
  };

  if (loading) return null;

  return (
    <div>
      <div className="flex items-start justify-between mb-4">
        <SummaryCards transactions={transactions} />
        <div className="ml-4 flex items-start">
          <div className="hidden sm:flex items-start">
            <button
              onClick={handleAddSpending}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200"
            >
              Add Spending
            </button>
          </div>
          <div className="sm:hidden fixed bottom-6 right-4 z-50">
            <button
              onClick={handleAddSpending}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
              aria-label="Add Spending"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <TrendChart transactions={transactions} />
        <SpendingPie transactions={transactions} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <TransactionsTable
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEdit={canEdit}
          />
        </div>
        <div>
          <InsightsCard transactions={transactions} />
        </div>
      </div>

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setPrefillTx(null);
        }}
        onSave={(tx) => {
          handleSave(tx);
          setPrefillTx(null);
        }}
        initialTx={prefillTx ?? editingTx}
        title={editingTx ? "Edit Transaction" : "New Transaction"}
      />

      {transactions.length === 0 && (
        <div className="text-center py-10 text-gray-400">
          <p>No transactions yet. Add some to see insights!</p>
        </div>
      )}
    </div>
  );
}
