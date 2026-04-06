// PublicPage.jsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import {
  Wallet,
  TrendingUp,
  PieChart,
  Shield,
  BarChart3,
  Rocket,
  Building2,
  Globe,
  CheckCircle,
  ArrowRight,
  Star,
  Moon,
  Sun,
 
} from "lucide-react";

export default function PublicPage() {
  const { dark, setDark } = useTheme();

  // Sync dark class on html element (if your ThemeContext doesn't already do this)
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const metrics = [
    { value: "70%", label: "Revenue per user increase", highlight: true },
    { value: "90%", label: "Reduction in manual processes", highlight: true },
    { value: "40K+", label: "Daily transaction processing", highlight: false },
    { value: "99.9%", label: "Platform uptime", highlight: false },
  ];

  const testimonials = [
    {
      name: "Bruno P. Piccolo",
      role: "CFO, World of Finance",
      content:
        "We completely understand where we need to improve. The insights are transformative.",
      rating: 5,
    },
    {
      name: "Sarah Chen",
      role: "CEO, Up‑Stepping",
      content:
        "Highly satisfied with the automation and reporting. A game‑changer for our financial ops.",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      role: "Founder, StartupScale",
      content:
        "99.99% satisfaction – the platform scales with us effortlessly.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Wallet className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                FinanceFlow
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#solutions"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition"
              >
                Solutions
              </a>
              <a
                href="#metrics"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition"
              >
                Metrics
              </a>
              <a
                href="#testimonials"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition"
              >
                Testimonials
              </a>
              <Link
                to="/login"
                className="px-4 py-2 text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                Sign In
              </Link>
              <Link
                to="/login"
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition"
              >
                Get Started
              </Link>
            </div>
            <div className="md:hidden">
              <Link
                to="/login"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Financial Infrastructure for{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Every Stage
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Whether you're a startup launching your first product or an
              enterprise managing complex global operations, we have a solution
              that fits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                Talk to Sales <ArrowRight size={18} />
              </Link>
              <Link
                to="/login"
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by / Stats Bar */}
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-6">
            Trusted by Industry Leaders
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                70%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                More than satisfied
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                90%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Reduction in manual work
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                99.99%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Client satisfaction
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                40K+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Daily transactions
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Solutions for different segments */}
      <section id="solutions" className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Solutions for Every Business Stage
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Startups */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition">
              <Rocket className="w-10 h-10 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">For Startups</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Launch with enterprise‑grade infrastructure. Start small, scale
                infinitely.
              </p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Pre‑built
                  compliance frameworks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Quick
                  deployment, minimal config
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Automated
                  invoicing & dashboard
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Unified
                  payment processing
                </li>
              </ul>
              <Link
                to="/login"
                className="text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </div>

            {/* SMEs */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition">
              <Building2 className="w-10 h-10 text-green-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">For SMEs</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Scale operations with confidence. Replace fragmented tools with
                a unified platform.
              </p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />{" "}
                  Integrated financial tools & data
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Automated
                  reconciliation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />{" "}
                  Comprehensive reporting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />{" "}
                  Compliance automation
                </li>
              </ul>
              <Link
                to="/login"
                className="text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </div>

            {/* Enterprises */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition">
              <Globe className="w-10 h-10 text-purple-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">For Enterprises</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Custom solutions for complex needs. Full enterprise program with
                unified scalability.
              </p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Deep API
                  integrations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Custom
                  workflows & policy as code
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />{" "}
                  Multi‑region deployment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> 24/7
                  dedicated support
                </li>
              </ul>
              <Link
                to="/login"
                className="text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Section */}
      <section id="metrics" className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
            Key Metrics That Matter
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Metrics can vary depending on industry, but our platform
            consistently delivers.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="text-center p-6 rounded-xl bg-gray-50 dark:bg-gray-800"
              >
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {metric.value}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                50%
              </div>
              <div className="text-sm text-gray-500">
                Reduction in non‑compliance
              </div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                25+
              </div>
              <div className="text-sm text-gray-500">
                Average support response (min)
              </div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                100%
              </div>
              <div className="text-sm text-gray-500">Audit trail coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-16 bg-gray-50 dark:bg-gray-800/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic mb-4">
                  "{t.content}"
                </p>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {t.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Financial Infrastructure?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join 600+ companies already building with FinanceFlow. Get started
            with a personalized consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
            >
              Contact Sales
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Products
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>FinanceFlow-Light</li>
                <li>FinanceFlow-Carefully</li>
                <li>FinanceFlow-Single</li>
                <li>Picking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Solutions
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>Tax Strategy</li>
                <li>Business Planning</li>
                <li>Accounting</li>
                <li>HR</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>Resources</li>
                <li>Videos</li>
                <li>Case Studies</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Company
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Careers</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
            <p>© 2026 FinanceFlow Pty Ltd. All rights reserved.</p>
            <div className="flex gap-4 mt-2 md:mt-0 items-center">
              <a href="#" className="hover:text-blue-600 transition">
                Terms
              </a>
              <a href="#" className="hover:text-blue-600 transition">
                Privacy
              </a>
              
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
