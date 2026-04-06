import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  loading: true,
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setTransactions(state, action) {
      state.items = action.payload;
    },
    addTransaction(state, action) {
      state.items.push(action.payload);
    },
    updateTransaction(state, action) {
      const { id, data } = action.payload;
      state.items = state.items.map((t) => (t.id === id ? { ...data, id } : t));
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const {
  setTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  setLoading,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;
