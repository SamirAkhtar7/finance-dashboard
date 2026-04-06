// InsightsPage.jsx
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTransactions } from "../../context/TransactionsContext";
import { useRole } from "../../context/RoleContext";
import { useTheme } from "../../context/ThemeContext";
import Sidebar from "../../components/Sidebar";

import {
  exportToCSV,
  getTotalExpenses,
  getTotalIncome,
  getBalance,
  getMonthlyComparison,
  getHighestSpendingCategory,
  getSpendingBreakdown,
  getMonthlyBalanceTrend,
  formatCurrency,
} from "../../lib/financeUtils";

// ---------- Utility Functions (reuse from Dashboard or define here) ----------
const getMonthlyIncomeExpense = (transactions) => {
  const monthlyMap = new Map();
  transactions.forEach((t) => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    const label = d.toLocaleString("default", {
      month: "short",
      year: "numeric",
    });
    if (!monthlyMap.has(key)) {
      monthlyMap.set(key, { month: label, income: 0, expense: 0 });
    }
    const entry = monthlyMap.get(key);
    if (t.type === "income") entry.income += t.amount;
    else entry.expense += t.amount;
  });
  return Array.from(monthlyMap.values()).sort((a, b) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return (
      months.indexOf(a.month.slice(0, 3)) - months.indexOf(b.month.slice(0, 3))
    );
  });
};

const getAverageTransaction = (transactions, type) => {
  const filtered = transactions.filter((t) => t.type === type);
  if (filtered.length === 0) return 0;
  const total = filtered.reduce((sum, t) => sum + t.amount, 0);
  return total / filtered.length;
};

// ---------- Chart Colors ----------
const COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec489a",
  "#06b6d4",
  "#84cc16",
];

// ---------- Subcomponents ----------
const SummaryCards = ({ transactions }) => {
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);
  const balance = getBalance(transactions);
  const avgIncome = getAverageTransaction(transactions, "income");
  const avgExpense = getAverageTransaction(transactions, "expense");

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 border-l-4 border-blue-500">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Total Balance
        </p>
        <p className="text-2xl font-bold mt-2">{formatCurrency(balance)}</p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 border-l-4 border-green-500">
        <p className="text-sm text-gray-500 dark:text-gray-400">Total Income</p>
        <p className="text-2xl font-bold mt-2 text-green-600">
          +{formatCurrency(income)}
        </p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 border-l-4 border-rose-500">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Total Expenses
        </p>
        <p className="text-2xl font-bold mt-2 text-rose-600">
          -{formatCurrency(expenses)}
        </p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 border-l-4 border-purple-500">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Avg Transaction
        </p>
        <p className="text-lg font-bold mt-2">
          <span className="text-green-600">
            ↑ {formatCurrency(avgIncome.toFixed(0))}
          </span>{" "}
          /{" "}
          <span className="text-rose-600">
            ↓ {formatCurrency(avgExpense.toFixed(0))}
          </span>
        </p>
      </div>
    </div>
  );
};

const MonthlyComparisonChart = ({ transactions }) => {
  const data = getMonthlyIncomeExpense(transactions);
  if (data.length === 0)
    return <div className="text-center py-8">No data available</div>;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
        📅 Monthly Income vs Expenses
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(v) => formatCurrency(v)} />
          <Tooltip formatter={(v) => formatCurrency(v)} />
          <Legend />
          <Bar dataKey="income" fill="#10b981" name="Income" />
          <Bar dataKey="expense" fill="#ef4444" name="Expense" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const SpendingPieChart = ({ transactions }) => {
  const data = getSpendingBreakdown(transactions);
  if (data.length === 0)
    return <div className="text-center py-8">No expense data</div>;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
        🥧 Spending by Category
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ category, percent }) =>
              `${category} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((_, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatCurrency(v)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

const BalanceTrendChart = ({ transactions }) => {
  const data = getMonthlyBalanceTrend(transactions);
  if (data.length === 0)
    return <div className="text-center py-8">No data available</div>;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
        📈 Cumulative Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(v) => formatCurrency(v)} />
          <Tooltip formatter={(v) => formatCurrency(v)} />
          <Legend />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#3b82f6"
            strokeWidth={3}
            name="Balance"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const InsightCards = ({ transactions }) => {
  const highest = getHighestSpendingCategory(transactions);
  const comparison = getMonthlyComparison(transactions);
  const totalExp = getTotalExpenses(transactions);
  const totalInc = getTotalIncome(transactions);
  const savingsRate =
    totalInc > 0 ? ((totalInc - totalExp) / totalInc) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="bg-linear-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-md p-5">
        <h3 className="font-bold text-lg mb-3">💡 Key Observations</h3>
        <ul className="space-y-2 text-sm">
          {highest && (
            <li className="flex justify-between">
              <span>🔥 Highest spending category:</span>
              <span className="font-bold">
                {highest.category} ({formatCurrency(highest.amount)})
              </span>
            </li>
          )}
          <li className="flex justify-between">
            <span>📊 Monthly expense change:</span>
            <span
              className={`font-bold ${
                comparison.percentChange > 0
                  ? "text-rose-500"
                  : comparison.percentChange < 0
                    ? "text-green-500"
                    : ""
              }`}
            >
              {comparison.percentChange > 0
                ? `↑ +${comparison.percentChange.toFixed(1)}%`
                : comparison.percentChange < 0
                  ? `↓ ${comparison.percentChange.toFixed(1)}%`
                  : "↔️ stable"}
            </span>
          </li>
          <li className="flex justify-between">
            <span>💰 Savings rate:</span>
            <span className="font-bold text-green-600">
              {savingsRate.toFixed(1)}%
            </span>
          </li>
          <li className="flex justify-between">
            <span>💸 Total expenses this month:</span>
            <span className="font-bold">
              {formatCurrency(comparison.current)}
            </span>
          </li>
          <li className="flex justify-between">
            <span>📉 Last month expenses:</span>
            <span className="font-bold">
              {formatCurrency(comparison.previous)}
            </span>
          </li>
        </ul>
      </div>
      <div className="bg-linear-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-md p-5">
        <h3 className="font-bold text-lg mb-3">📌 Financial Health</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Expense-to-Income Ratio</span>
              <span>
                {totalInc > 0 ? ((totalExp / totalInc) * 100).toFixed(1) : 0}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-rose-500 h-2 rounded-full"
                style={{
                  width: `${totalInc > 0 ? (totalExp / totalInc) * 100 : 0}%`,
                }}
              ></div>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm">
              {savingsRate > 20
                ? "🎉 Excellent! You're saving more than 20% of your income."
                : savingsRate > 10
                  ? "👍 Good job! Try to increase your savings rate above 20%."
                  : "⚠️ Your savings rate is low. Consider reducing discretionary spending."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Main Insights Page Component ----------
export default function InsightsPage() {
  const { transactions } = useTransactions();
  const { role, setRole } = useRole();
  const { dark, setDark } = useTheme();

  const handleExport = () => {
    exportToCSV(transactions);
  };

  // Check if there are any transactions
  const hasData = transactions.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Financial Insights
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Deep analysis of your spending patterns and financial health
          </p>
        </div>

        {!hasData ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
            <p className="text-gray-500">
              No transactions yet. Add some to see insights!
            </p>
          </div>
        ) : (
          <>
            <SummaryCards transactions={transactions} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <MonthlyComparisonChart transactions={transactions} />
              <SpendingPieChart transactions={transactions} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <BalanceTrendChart transactions={transactions} />
              <InsightCards transactions={transactions} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
