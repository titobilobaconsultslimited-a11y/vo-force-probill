"use client";

import { useAuth } from "@/lib/authContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Link from "next/link";

function DashboardContent() {
  const { user, company, logout } = useAuth();

  return (
    <div className="min-h-screen bg-probill-dark">
      {/* Navigation */}
      <nav className="bg-gray-900 border-b border-gray-800 px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <span className="text-probill-red">VO Force</span> ProBill
        </h1>
        <div className="flex gap-6 items-center">
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Invoices
          </Link>
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Services
          </Link>
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Reports
          </Link>
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Settings
          </Link>
          <button
            onClick={logout}
            className="text-gray-300 hover:text-probill-red"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-2">Dashboard</h2>
        <p className="text-gray-400 mb-8">Welcome back, {user?.fullName}!</p>

        {/* Welcome Message */}
        <div className="bg-gradient-red rounded-lg p-6 mb-8 text-white">
          <h3 className="text-2xl font-bold">{company?.name}</h3>
          <p className="mt-2 text-red-100">
            Manage your invoices, services, and track your P&L in real-time.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Revenue", value: "$0.00", change: "0%" },
            { label: "Total Expenses", value: "$0.00", change: "0%" },
            { label: "Net Profit", value: "$0.00", change: "0%" },
            { label: "Outstanding", value: "$0.00", change: "0%" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-probill-red transition"
            >
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-probill-red mb-2">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500">{stat.change} this month</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href="/dashboard/invoices/new"
                className="block w-full btn-primary text-center py-3"
              >
                + Create New Invoice
              </Link>
              <Link
                href="/dashboard/services"
                className="block w-full btn-secondary text-center py-3"
              >
                + Add Service/Product
              </Link>
              <Link
                href="/dashboard/reports"
                className="block w-full btn-secondary text-center py-3"
              >
                + View Reports
              </Link>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Setup Checklist</h3>
            <div className="space-y-3">
              {[
                { done: false, text: "Add at least 1 service" },
                { done: false, text: "Create first invoice" },
                { done: false, text: "Track your P&L" },
                { done: false, text: "Configure settings" },
              ].map((item, idx) => (
                <label key={idx} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.done}
                    readOnly
                    className="w-5 h-5 accent-probill-red"
                  />
                  <span className={item.done ? "line-through text-gray-500" : ""}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Getting Started</h3>
          <div className="text-gray-300 space-y-2">
            <p>
              📝 <strong>Create Services:</strong> Add your services/products with cost and selling prices
            </p>
            <p>
              📄 <strong>Create Invoices:</strong> Generate invoices for clients - costs will auto-generate
              as expenses
            </p>
            <p>
              💰 <strong>Track P&L:</strong> View real-time profit & loss calculations with detailed
              reports
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

  return (
    <div className="min-h-screen bg-probill-dark">
      {/* Navigation */}
      <nav className="bg-gray-900 border-b border-gray-800 px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <span className="text-probill-red">VO Force</span> ProBill
        </h1>
        <div className="flex gap-6 items-center">
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Invoices
          </Link>
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Services
          </Link>
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Reports
          </Link>
          <Link href="#" className="text-gray-300 hover:text-probill-red">
            Settings
          </Link>
          <button
            onClick={logout}
            className="text-gray-300 hover:text-probill-red"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-2">Dashboard</h2>
        <p className="text-gray-400 mb-8">Welcome back, {user?.fullName}!</p>

        {/* Welcome Message */}
        <div className="bg-gradient-red rounded-lg p-6 mb-8 text-white">
          <h3 className="text-2xl font-bold">{company?.name}</h3>
          <p className="mt-2 text-red-100">
            Manage your invoices, services, and track your P&L in real-time.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Revenue", value: "$0.00", change: "0%" },
            { label: "Total Expenses", value: "$0.00", change: "0%" },
            { label: "Net Profit", value: "$0.00", change: "0%" },
            { label: "Outstanding", value: "$0.00", change: "0%" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-probill-red transition"
            >
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-probill-red mb-2">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500">{stat.change} this month</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href="/dashboard/invoices/new"
                className="block w-full btn-primary text-center py-3"
              >
                + Create New Invoice
              </Link>
              <Link
                href="/dashboard/services"
                className="block w-full btn-secondary text-center py-3"
              >
                + Add Service/Product
              </Link>
              <Link
                href="/dashboard/reports"
                className="block w-full btn-secondary text-center py-3"
              >
                + View Reports
              </Link>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Setup Checklist</h3>
            <div className="space-y-3">
              {[
                { done: false, text: "Add at least 1 service" },
                { done: false, text: "Create first invoice" },
                { done: false, text: "Track your P&L" },
                { done: false, text: "Configure settings" },
              ].map((item, idx) => (
                <label key={idx} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.done}
                    readOnly
                    className="w-5 h-5 accent-probill-red"
                  />
                  <span className={item.done ? "line-through text-gray-500" : ""}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Getting Started</h3>
          <div className="text-gray-300 space-y-2">
            <p>
              📝 <strong>Create Services:</strong> Add your services/products with cost and selling prices
            </p>
            <p>
              📄 <strong>Create Invoices:</strong> Generate invoices for clients - costs will auto-generate
              as expenses
            </p>
            <p>
              💰 <strong>Track P&L:</strong> View real-time profit & loss calculations with detailed
              reports
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
