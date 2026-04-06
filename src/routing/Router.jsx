import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../pages/private/Layout";
import DashboardPage from "../pages/private/DashboardPage";
import TransactionsPage from "../pages/private/TransactionsPage";
import InsightsPage from "../pages/private/insights";
import PublicPage from "../pages/Public/page";
import LoginPage from "../pages/Public/loginPage";
// ThemeProvider is applied at the app root (src/App.jsx)
import { RoleProvider } from "../context/RoleContext";
import { TransactionsProvider } from "../context/TransactionsContext";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <RoleProvider>
        <TransactionsProvider>
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<PublicPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Private pages under /app - rendered inside Layout */}
            <Route path="/app" element={<Layout />}>
              <Route index element={<DashboardPage />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="transactions" element={<TransactionsPage />} />
              <Route path="insights" element={<InsightsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </TransactionsProvider>
      </RoleProvider>
    </BrowserRouter>
  );
}
