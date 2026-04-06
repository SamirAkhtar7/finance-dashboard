import React, { createContext, useContext, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setTransactions,
  addTransaction as addTxAction,
  updateTransaction as updateTxAction,
  deleteTransaction as deleteTxAction,
  setLoading,
} from "../store/transactionsSlice";
import {
  fetchMockTransactions,
  loadFromStorage,
  saveToStorage,
  STORAGE_KEYS,
} from "../hooks/api";

const TransactionsContext = createContext(null);

export const TransactionsProvider = ({ children }) => {
  const dispatch = useDispatch();
  const transactions = useSelector((state) => state.transactions.items);
  const loading = useSelector((state) => state.transactions.loading);

  useEffect(() => {
    const init = async () => {
      dispatch(setLoading(true));
      const stored = loadFromStorage(STORAGE_KEYS.TRANSACTIONS, []);
      if (stored.length > 0) {
        dispatch(setTransactions(stored));
        dispatch(setLoading(false));
      } else {
        const mock = await fetchMockTransactions();
        dispatch(setTransactions(mock));
        saveToStorage(STORAGE_KEYS.TRANSACTIONS, mock);
        dispatch(setLoading(false));
      }
    };
    init();
  }, [dispatch]);

  useEffect(() => {
    if (!loading) saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
  }, [transactions, loading]);

  const addTransaction = (tx) => {
    const newTx = { ...tx, id: Date.now().toString() };
    dispatch(addTxAction(newTx));
  };

  const updateTransaction = (id, updatedTx) => {
    dispatch(updateTxAction({ id, data: updatedTx }));
  };

  const deleteTransaction = (id) => {
    dispatch(deleteTxAction(id));
  };

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        loading,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
};

export const useTransactions = () => {
  const ctx = useContext(TransactionsContext);
  if (!ctx)
    throw new Error("useTransactions must be used within TransactionsProvider");
  return ctx;
};

export default TransactionsContext;
