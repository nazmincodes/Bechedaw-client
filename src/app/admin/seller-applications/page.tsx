"use client";

import { useEffect, useState } from "react";

type Application = {
  _id: string;
  businessName: string;
  phone: string;
  address: string;
  description: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  rejectionReason?: string;
  nidOrDocument?: string;
  reviewedAt?: string;
  createdAt: string;
  user?: {
    name?: string;
    email?: string;
  };
};

export default function AdminSellerApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState("");
  const [filter, setFilter] = useState("ALL");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/seller-applications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load applications");
      }

      setApplications(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleAction = async (
    id: string,
    action: "approve" | "reject"
  ) => {
    let rejectionReason = "";

    if (action === "approve") {
      if (!window.confirm("Approve this seller application?")) return;
    } else {
      rejectionReason =
        window.prompt("Enter rejection reason:") || "";

      if (!rejectionReason.trim()) return;
    }

    try {
      setProcessing(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/seller-applications/${id}/${action}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          ...(action === "reject"
            ? { body: JSON.stringify({ rejectionReason }) }
            : {}),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Action failed");
      }

      await fetchApplications();
      alert(result.message);
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setProcessing("");
    }
  };

  const filteredApplications =
    filter === "ALL"
      ? applications
      : applications.filter((application) => application.status === filter);

  const pendingCount = applications.filter(
    (application) => application.status === "PENDING"
  ).length;

  const approvedCount = applications.filter(
    (application) => application.status === "APPROVED"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "REJECTED"
  ).length;

  return (
    <main className="min-h-screen bg-[#faf7f4] px-4 py-10 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#30231e] dark:text-white">
              Seller Applications
            </h1>
            <p className="mt-2 text-[#8b7b72] dark:text-[#a18f85]">
              Review and manage seller registration requests.
            </p>
          </div>

          <button
            onClick={fetchApplications}
            className="rounded-xl bg-[#9c4526] px-5 py-3 font-semibold text-white hover:bg-[#602b1b]"
          >
            Refresh Applications
          </button>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Applications", value: applications.length },
            { label: "Pending", value: pendingCount },
            { label: "Approved", value: approvedCount },
            { label: "Rejected", value: rejectedCount },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <p className="text-sm text-[#8b7b72] dark:text-[#a18f85]">
                {item.label}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#30231e] dark:text-white">
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {["ALL", "PENDING", "APPROVED", "REJECTED"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                filter === status
                  ? "bg-[#9c4526] text-white"
                  : "bg-white text-[#62534b] hover:bg-[#f3e7df] dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
            >
              {status === "ALL" ? "All" : status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-10 text-center text-[#8b7b72] dark:bg-gray-900">
            Loading applications...
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600 dark:bg-red-950">
            {error}
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center text-[#8b7b72] dark:bg-gray-900">
            No applications found.
          </div>
        ) : (
          <div className="grid gap-5">
            {filteredApplications.map((application) => (
              <div
                key={application._id}
                className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#30231e] dark:text-white">
                      {application.businessName}
                    </h3>
                    <p className="mt-1 text-sm text-[#8b7b72] dark:text-[#a18f85]">
                      Applicant: {application.user?.name || "Unknown"}
                    </p>
                    <p className="text-sm text-[#8b7b72] dark:text-[#a18f85]">
                      {application.user?.email || "No email"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      application.status === "PENDING"
                        ? "bg-amber-100 text-amber-700"
                        : application.status === "APPROVED"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-[#8b7b72] dark:text-[#a18f85]">
                      Phone
                    </p>
                    <p className="mt-1 text-[#30231e] dark:text-white">
                      {application.phone}
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#8b7b72] dark:text-[#a18f85]">
                      Address
                    </p>
                    <p className="mt-1 text-[#30231e] dark:text-white">
                      {application.address}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-semibold text-[#8b7b72] dark:text-[#a18f85]">
                    Business Description
                  </p>
                  <p className="mt-1 text-sm text-[#62534b] dark:text-gray-300">
                    {application.description}
                  </p>
                </div>

                {application.nidOrDocument && (
                  <div className="mt-4">
                    <a href={application.nidOrDocument} target="_blank" rel="noreferrer" className="font-semibold text-[#9c4526] underline">View NID / Identity Document</a>
                  </div>
                )}
                {application.reviewedAt && <p className="mt-3 text-xs text-[#8b7b72]">Reviewed: {new Date(application.reviewedAt).toLocaleString()}</p>}

                {application.rejectionReason && (
                  <p className="mt-3 text-sm text-red-600">
                    Rejection reason: {application.rejectionReason}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ead6cc] pt-4 dark:border-gray-800">
                  <p className="text-xs text-[#a18f85]">
                    Applied: {new Date(application.createdAt).toLocaleDateString()}
                  </p>

                  {application.status === "PENDING" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          handleAction(application._id, "approve")
                        }
                        disabled={processing === application._id}
                        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          handleAction(application._id, "reject")
                        }
                        disabled={processing === application._id}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}



