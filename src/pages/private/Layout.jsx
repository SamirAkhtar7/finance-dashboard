import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { useRole } from "../../context/RoleContext";
import { useTheme } from "../../context/ThemeContext";
import { useTransactions } from "../../context/TransactionsContext";
import { exportToCSV } from "../../lib/financeUtils";

export default function Layout() {
  const { role, setRole } = useRole();
  const { dark, setDark } = useTheme();
  const { transactions } = useTransactions();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen md:flex">
      <Sidebar darkMode={dark} setDarkMode={setDark} />
      <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto">
        <Navbar
          role={role}
          setRole={setRole}
          dark={dark}
          setDark={setDark}
          canEdit={role === "admin"}
          onAdd={() => navigate("/transactions")}
          onExport={() => exportToCSV(transactions)}
        />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
