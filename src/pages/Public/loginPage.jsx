// LoginPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { Eye, EyeOff, Mail, Lock, LogIn, Sun, Moon } from "lucide-react";

// Mock user database
const MOCK_USERS = [
  {
    email: "admin@finance.com",
    password: "admin123",
    role: "admin",
    name: "Admin User",
  },
  {
    email: "viewer@finance.com",
    password: "viewer123",
    role: "viewer",
    name: "Viewer User",
  },
  {
    email: "demo@finance.com",
    password: "demo",
    role: "viewer",
    name: "Demo User",
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { dark, setDark } = useTheme();

  // Check if already logged in
  useEffect(() => {
    const storedRole = localStorage.getItem("finance_dashboard_role");
    const storedUser = localStorage.getItem("finance_dashboard_user");
    if (storedRole && storedUser) {
      navigate("/app/dashboard");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = MOCK_USERS.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );

    if (user) {
      // Store user info and role
      localStorage.setItem("finance_dashboard_role", user.role);
      localStorage.setItem(
        "finance_dashboard_user",
        JSON.stringify({ name: user.name, email: user.email }),
      );
      // Redirect to dashboard
      navigate("/app/dashboard");
    } else {
      setError("Invalid email or password. Try admin@finance.com / admin123");
    }
    setIsLoading(false);
  };

  const fillDemoCredentials = (type) => {
    if (type === "admin") {
      setEmail("admin@finance.com");
      setPassword("admin123");
      setError("");
    } else {
      setEmail("viewer@finance.com");
      setPassword("viewer123");
      setError("");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      {/* Theme Toggle Button */}
      

      {/* Login Card */}
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          {/* Brand Header */}
          <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-8 text-center">
            <h1 className="text-3xl font-bold text-white">FinanceFlow</h1>
            <p className="text-blue-100 mt-2">Smart Financial Dashboard</p>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition"
                    placeholder="••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-3 text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md disabled:opacity-70"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn size={18} /> Sign In
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-center text-gray-500 dark:text-gray-400 mb-3">
                Demo Credentials (click to autofill)
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => fillDemoCredentials("admin")}
                  className="flex-1 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 py-2 rounded-lg transition"
                >
                  👑 Admin
                </button>
                <button
                  onClick={() => fillDemoCredentials("viewer")}
                  className="flex-1 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 py-2 rounded-lg transition"
                >
                  👁️ Viewer
                </button>
              </div>
              <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-3">
                Admin: admin@finance.com / admin123
                <br />
                Viewer: viewer@finance.com / viewer123
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-6">
          © 2026 FinanceFlow. Secure financial tracking.
        </p>
      </div>
    </div>
  );
}
