import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { User, Sun, Moon, Download, Plus, Menu, X } from "lucide-react";

export default function Navbar({
  role,
  setRole,
  dark,
  setDark,
  canEdit,
  onAdd,
  onExport,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <div className="shrink-0">
            <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FinanceFlow
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
              Smart financial overview
            </p>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <RoleSelector role={role} setRole={setRole} />
           
            <ExportButton onExport={onExport} />
            {canEdit && <AddButton onAdd={onAdd} />}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-200 dark:border-gray-700 animate-fadeIn">
            <RoleSelector role={role} setRole={setRole} fullWidth />
            <div className="flex items-center justify-between">
              <ThemeToggle dark={dark} setDark={setDark} />
              <ExportButton onExport={onExport} />
            </div>
            {canEdit && <AddButton onAdd={onAdd} fullWidth />}
          </div>
        )}
      </div>
    </nav>
  );
}

// Sub-components for better organization

const RoleSelector = ({ role, fullWidth = false }) => (
  <div
    className={`flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-full shadow-inner ${fullWidth ? "w-full justify-between" : ""}`}
  >
    <User size={16} className="text-gray-500 dark:text-gray-400" />
    <span className="font-medium text-sm">
      {role === "admin" ? "⚙️ Admin" : "👁️ Viewer"}
    </span>
  </div>
);



const ExportButton = ({ onExport }) => (
  <button
    onClick={onExport}
    className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 text-sm font-medium shadow-sm"
  >
    <Download size={16} />
    <span className="hidden sm:inline">Export CSV</span>
  </button>
);

const AddButton = ({ onAdd, fullWidth = false }) => (
  <button
    onClick={onAdd}
    className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 ${
      fullWidth ? "w-full" : ""
    }`}
  >
    <Plus size={16} />
    <span>Add</span>
  </button>
);
