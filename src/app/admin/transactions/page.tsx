"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Payment = {
  _id: string;
  order: {
    _id: string;
    orderStatus: string;
    paymentStatus: string;
  } | null;
  buyer: {
    name: string;
    email: string;
  } | null;
  seller: {
    name: string;
    email: string;
  } | null;
  amount: number;
  currency: string;
  paymentMethod: string;
  transactionId: string;
  status: string;
  createdAt: string;
};

export default function AdminTransactionsPage() {
  const router = useRouter();

  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("ALL");
  const [paymentMethod, setPaymentMethod] = useState("ALL");

  const fetchPayments = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        status,
        paymentMethod,
      });

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/payments/admin/all?${params}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load transactions.");
      }

      setPayments(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [status, paymentMethod]);

  const totalAmount = payments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const successfulPayments = payments.filter(
    (payment) => payment.status === "SUCCESS"
  ).length;

  const pendingPayments = payments.filter(
    (payment) => payment.status === "PENDING"
  ).length;

  const failedPayments = payments.filter(
    (payment) => payment.status === "FAILED"
  ).length;

  const getStatusStyle = (value: string) => {
    switch (value) {
      case "SUCCESS":
        return "bg-green-100 text-green-700";
      case "PENDING":
        return "bg-amber-100 text-amber-700";
      case "FAILED":
        return "bg-red-100 text-red-700";
      case "REFUNDED":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-[#f3e7df] text-[#62534b]";
    }
  };

  return (
    <main className="min-h-screen bg-[#faf7f4] px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-[#9c4526]">
              ADMIN PANEL
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-[#30231e]">
              Transaction Management
            </h1>

            <p className="mt-2 text-[#8b7b72]">
              Monitor all marketplace payment transactions.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl border border-[#ead6cc] bg-white px-5 py-3 font-semibold text-[#62534b] transition hover:bg-[#faf7f4]"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#8b7b72]">
              Total Transactions
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#30231e]">
              {payments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#8b7b72]">
              Successful Payments
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-green-600">
              {successfulPayments}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#8b7b72]">
              Pending Payments
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-amber-600">
              {pendingPayments}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#8b7b72]">
              Failed Payments
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-red-600">
              {failedPayments}
            </h2>
          </div>

        </div>

        {/* Total Amount */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#9c4526] to-[#482014] p-7 text-white shadow-lg">
          <p className="text-sm font-semibold text-[#9c4526]">
            TOTAL AMOUNT IN FILTERED TRANSACTIONS
          </p>

          <h2 className="mt-3 text-3xl font-extrabold">
            BDT {totalAmount.toLocaleString()}
          </h2>
        </div>

        {/* Filters */}
        <div className="mb-6 rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-lg font-extrabold text-[#30231e]">
                All Transactions
              </h2>

              <p className="mt-1 text-sm text-[#8b7b72]">
                Filter transactions by payment status and method.
              </p>
            </div>

            <button
              onClick={fetchPayments}
              className="rounded-xl bg-[#9c4526] px-5 py-3 font-bold text-white transition hover:bg-[#602b1b]"
            >
              ↻ Refresh
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Payment Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-[#62534b] outline-none focus:border-[#9c4526]"
              >
                <option value="ALL">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="SUCCESS">Success</option>
                <option value="FAILED">Failed</option>
                <option value="REFUNDED">Refunded</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Payment Method
              </label>

              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-[#62534b] outline-none focus:border-[#9c4526]"
              >
                <option value="ALL">All Methods</option>
                <option value="STRIPE">Stripe</option>
                <option value="SSLCOMMERZ">SSLCommerz</option>
              </select>
            </div>

          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Transaction Table */}
        <div className="overflow-hidden rounded-2xl border border-[#ead6cc] bg-white shadow-sm">

          {loading ? (
            <div className="py-16 text-center font-bold text-[#9c4526]">
              Loading Transactions...
            </div>
          ) : payments.length === 0 ? (
            <div className="py-16 text-center">
              <div className="text-5xl">💳</div>

              <h3 className="mt-4 text-xl font-bold text-[#30231e]">
                No Transactions Found
              </h3>

              <p className="mt-2 text-sm text-[#8b7b72]">
                There are no transactions matching your filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left">

                <thead className="bg-[#faf7f4]">
                  <tr>
                    {[
                      "Transaction",
                      "Buyer",
                      "Seller",
                      "Amount",
                      "Method",
                      "Payment Status",
                      "Order Status",
                      "Date",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-xs font-extrabold uppercase tracking-wide text-[#8b7b72]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {payments.map((payment) => (
                    <tr
                      key={payment._id}
                      className="transition hover:bg-[#faf7f4]"
                    >

                      <td className="px-5 py-5">
                        <p className="font-bold text-[#30231e]">
                          {payment.transactionId || "Not Available"}
                        </p>

                        <p className="mt-1 text-xs text-[#a18f85]">
                          ID: {payment._id.slice(-8)}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <p className="font-semibold text-[#30231e]">
                          {payment.buyer?.name || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-[#8b7b72]">
                          {payment.buyer?.email || ""}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <p className="font-semibold text-[#30231e]">
                          {payment.seller?.name || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-[#8b7b72]">
                          {payment.seller?.email || ""}
                        </p>
                      </td>

                      <td className="px-5 py-5 font-extrabold text-[#30231e]">
                        {payment.currency}{" "}
                        {payment.amount.toLocaleString()}
                      </td>

                      <td className="px-5 py-5">
                        <span className="rounded-lg bg-[#f3e7df] px-3 py-2 text-xs font-bold text-[#9c4526]">
                          {payment.paymentMethod}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <span
                          className={`rounded-full px-3 py-2 text-xs font-bold ${getStatusStyle(
                            payment.status
                          )}`}
                        >
                          {payment.status}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <span className="rounded-lg bg-[#f3e7df] px-3 py-2 text-xs font-bold text-[#62534b]">
                          {payment.order?.orderStatus || "N/A"}
                        </span>
                      </td>

                      <td className="px-5 py-5 text-sm text-[#62534b]">
                        {new Date(payment.createdAt).toLocaleDateString()}
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>
    </main>
  );
}

