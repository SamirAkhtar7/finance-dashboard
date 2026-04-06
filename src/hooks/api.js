// Mock API and storage helpers
export const STORAGE_KEYS = {
  TRANSACTIONS: "finance_dashboard_transactions",
  ROLE: "finance_dashboard_role",
  THEME: "finance_dashboard_theme",
};

export const loadFromStorage = (key, defaultValue) => {
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return defaultValue;
    }
  }
  return defaultValue;
};

export const saveToStorage = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

// Simple mock fetcher for demo/testing
const MOCK_TRANSACTIONS = [
  {
    id: "1",
    date: "2026-01-15",
    amount: 3500,
    category: "Salary",
    type: "income",
    description: "Monthly salary",
  },
  {
    id: "2",
    date: "2026-01-20",
    amount: 120,
    category: "Food",
    type: "expense",
    description: "Groceries",
  },
  {
    id: "3",
    date: "2026-01-25",
    amount: 45,
    category: "Transport",
    type: "expense",
    description: "Uber rides",
  },
  {
    id: "4",
    date: "2026-02-05",
    amount: 200,
    category: "Shopping",
    type: "expense",
    description: "New clothes",
  },
  {
    id: "5",
    date: "2026-02-10",
    amount: 3500,
    category: "Salary",
    type: "income",
    description: "Monthly salary",
  },
  {
    id: "6",
    date: "2026-02-18",
    amount: 85,
    category: "Bills",
    type: "expense",
    description: "Electricity bill",
  },
  {
    id: "7",
    date: "2026-02-22",
    amount: 60,
    category: "Entertainment",
    type: "expense",
    description: "Netflix",
  },
  {
    id: "8",
    date: "2026-03-01",
    amount: 500,
    category: "Freelance",
    type: "income",
    description: "Website project",
  },
  {
    id: "9",
    date: "2026-03-10",
    amount: 150,
    category: "Healthcare",
    type: "expense",
    description: "Pharmacy",
  },
  {
    id: "10",
    date: "2026-03-15",
    amount: 3500,
    category: "Salary",
    type: "income",
    description: "Monthly salary",
  },
  {
    id: "11",
    date: "2026-03-20",
    amount: 95,
    category: "Food",
    type: "expense",
    description: "Restaurant dinner",
  },
  {
    id: "12",
    date: "2026-04-01",
    amount: 220,
    category: "Bills",
    type: "expense",
    description: "Internet bill",
  },
];

export const fetchMockTransactions = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve([...MOCK_TRANSACTIONS]), 300),
  );
