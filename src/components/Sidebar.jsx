import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  User,
  Settings,
  Moon,
  Sun,
  LogOut,
} from "lucide-react";

export default function Sidebar({ user }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    {
      path: "/app/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      path: "/app/transactions",
      label: "Transactions",
      icon: <Receipt size={20} />,
    },
    {
      path: "/app/insights",
      label: "Insights",
      icon: <TrendingUp size={20} />,
    },
  ];

  const linkClass = (isActive) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
      isActive
        ? "bg-linear-to-r from-blue-500/20 to-indigo-500/20 text-blue-700 dark:text-blue-400 font-medium shadow-sm"
        : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:translate-x-1"
    } ${collapsed ? "justify-center" : "justify-start"}`;

  // Get user info from localStorage if not provided
  let displayUser = user;
  if (!displayUser) {
    try {
      const stored = localStorage.getItem("finance_dashboard_user");
      if (stored) displayUser = JSON.parse(stored);
    } catch (e) {
      // If parsing fails, ignore and fallback to default user
      // Log for debugging so compiler/tools don't flag an empty block
      console.warn("Failed to parse stored user", e);
    }
    if (!displayUser) displayUser = { name: "User", email: "" };
  }

  const handleLogout = () => {
    localStorage.removeItem("finance_dashboard_role");
    localStorage.removeItem("finance_dashboard_user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <>
      {/* Mobile overlay - closes sidebar when clicking outside (optional) */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity lg:hidden ${
          collapsed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        onClick={() => setCollapsed(true)}
      />

      <aside
        className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-xl z-50 transition-all duration-300 flex flex-col ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Header with logo & collapse button */}
        <div
          className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} p-4 border-b border-gray-200 dark:border-gray-800`}
        >
          {!collapsed && (
            <h1 className="text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FinanceFlow
            </h1>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 px-3 space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => linkClass(isActive)}
              title={collapsed ? item.label : undefined}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User Profile Section (collapsible aware) */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-4">
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                {displayUser.name?.charAt(0) || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {displayUser.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {displayUser.email}
                </p>
              </div>
              <button
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut size={16} className="text-gray-500" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                {displayUser.name?.charAt(0) || "U"}
              </div>
              <ThemeToggleSmall />
            </div>
          )}
        </div>

        {/* Optional footer with theme toggle (only when expanded) */}
        {/* {!collapsed && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Theme
            </span>
              <ThemeToggleSmall />
          </div>
        )} */}
      </aside>

      {/* Push content when sidebar is expanded (for layout integration) */}
      <div
        className={`transition-all duration-300 hidden lg:block ${collapsed ? "ml-20" : "ml-64"}`}
      />
    </>
  );
}

function ThemeToggleSmall() {
  const { dark, setDark } = useTheme();
  return (
    <button
      onClick={() => setDark(!dark)}
      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
      title="Toggle theme"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
