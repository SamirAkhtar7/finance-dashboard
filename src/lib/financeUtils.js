// Finance utility functions and types
export const TransactionType = {
  INCOME: "income",
  EXPENSE: "expense",
};

export const TransactionCategory = {
  SALARY: "Salary",
  FREELANCE: "Freelance",
  OTHER_INCOME: "Other Income",
  FOOD: "Food",
  TRANSPORT: "Transport",
  SHOPPING: "Shopping",
  BILLS: "Bills",
  ENTERTAINMENT: "Entertainment",
  HEALTHCARE: "Healthcare",
  OTHER_EXPENSE: "Other Expense",
};

export const getTotalIncome = (transactions) =>
  transactions
    .filter((t) => t.type === TransactionType.INCOME)
    .reduce((s, t) => s + t.amount, 0);

export const getTotalExpenses = (transactions) =>
  transactions
    .filter((t) => t.type === TransactionType.EXPENSE)
    .reduce((s, t) => s + t.amount, 0);

export const getBalance = (transactions) =>
  getTotalIncome(transactions) - getTotalExpenses(transactions);

export const getMonthlyBalanceTrend = (transactions) => {
  const map = new Map();
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );
  let running = 0;
  sorted.forEach((t) => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    const label = d.toLocaleString("default", {
      month: "short",
      year: "numeric",
    });
    if (t.type === TransactionType.INCOME) running += t.amount;
    else running -= t.amount;
    map.set(key, { month: label, balance: running });
  });
  return Array.from(map.values());
};

export const getSpendingBreakdown = (transactions) => {
  const expenses = transactions.filter(
    (t) => t.type === TransactionType.EXPENSE,
  );
  const catMap = new Map();
  expenses.forEach((e) =>
    catMap.set(e.category, (catMap.get(e.category) || 0) + e.amount),
  );
  return Array.from(catMap.entries()).map(([category, amount]) => ({
    category,
    amount,
  }));
};

export const getHighestSpendingCategory = (transactions) => {
  const breakdown = getSpendingBreakdown(transactions);
  if (!breakdown.length) return null;
  return breakdown.reduce((max, curr) =>
    curr.amount > max.amount ? curr : max,
  );
};

export const getMonthlyComparison = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const getMonthExpenses = (month, year) =>
    transactions
      .filter((t) => {
        const d = new Date(t.date);
        return (
          t.type === TransactionType.EXPENSE &&
          d.getMonth() === month &&
          d.getFullYear() === year
        );
      })
      .reduce((sum, t) => sum + t.amount, 0);

  const current = getMonthExpenses(currentMonth, currentYear);
  const previous = getMonthExpenses(prevMonth, prevYear);
  const percentChange =
    previous === 0
      ? current === 0
        ? 0
        : 100
      : ((current - previous) / previous) * 100;
  return { current, previous, percentChange };
};

export const exportToCSV = (transactions) => {
  const headers = ["ID", "Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) => [
    t.id,
    t.date,
    t.description,
    t.category,
    t.type,
    t.amount,
  ]);
  const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `transactions_${new Date().toISOString().slice(0, 19)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const formatCurrency = (value) => {
  if (value == null || value === "") return "₹0";
  const num = Number(value) || 0;
  return `₹${num.toLocaleString("en-IN")}`;
};
