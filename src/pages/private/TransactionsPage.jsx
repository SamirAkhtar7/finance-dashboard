import React, { useState } from "react";
import TransactionsTable from "../../components/TransactionsTable";
import TransactionModal from "../../components/TransactionModal";
import InsightsCard from "../../components/InsightsCard";
import SummaryCards from "../../components/SummaryCards";
import { useTransactions } from "../../context/TransactionsContext";

export default function TransactionsPage() {
  const {
    transactions,
    loading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setModalOpen(true);
  };
  const handleAdd = () => {
    setEditingTx(null);
    setModalOpen(true);
  };
  const handleSave = (txData) => {
    if (editingTx) updateTransaction(editingTx.id, txData);
    else addTransaction(txData);
  };
  const handleDelete = (id) => {
    if (window.confirm("Delete transaction?")) deleteTransaction(id);
  };

  if (loading) return null;

  return (
    <div>
      <div className="mb-6">
        <SummaryCards transactions={transactions} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TransactionsTable
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEdit={true}
          />
        </div>
        <div>
          <InsightsCard transactions={transactions} />
        </div>
      </div>

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialTx={editingTx}
        title={editingTx ? "Edit Transaction" : "New Transaction"}
      />
    </div>
  );
}
