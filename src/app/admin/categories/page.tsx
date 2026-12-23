"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Category = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
};

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  image: "",
};

export default function AdminCategoriesPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/categories/admin/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load categories");
      }

      setCategories(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const url = editingId
        ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/categories/${editingId}`
        : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/categories`;

      const response = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          slug: form.slug.toLowerCase().trim().replace(/\s+/g, "-"),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save category");
      }

      setMessage(
        editingId
          ? "Category updated successfully!"
          : "Category created successfully!"
      );

      setForm(emptyForm);
      setEditingId("");

      await fetchCategories();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save category"
      );
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (category: Category) => {
    setEditingId(category._id);

    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description || "",
      image: category.image || "",
    });

    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId("");
    setForm(emptyForm);
    setError("");
    setMessage("");
  };

  const deleteCategory = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this category?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/categories/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete category");
      }

      setMessage("Category deactivated successfully!");

      if (editingId === id) {
        cancelEdit();
      }

      await fetchCategories();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete category"
      );
    }
  };

  const activeCount = categories.filter((item) => item.isActive).length;
  const inactiveCount = categories.length - activeCount;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 dark:bg-[#100D1C] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="mb-3 inline-block text-sm text-violet-600 hover:underline dark:text-violet-400"
            >
              ← Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold">Category Management</h1>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Create, update and manage marketplace categories.
            </p>
          </div>

          <button
            onClick={fetchCategories}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            ↻ Refresh
          </button>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Categories
            </p>
            <h2 className="mt-2 text-3xl font-bold">{categories.length}</h2>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Active Categories
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {activeCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Inactive Categories
            </p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {inactiveCount}
            </h2>
          </div>
        </div>

        <section className="mb-8 rounded-2xl border border-violet-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
          <h2 className="mb-5 text-xl font-bold">
            {editingId ? "Edit Category" : "Create New Category"}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Category Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Electronics"
                required
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-violet-500 dark:border-white/10 dark:bg-[#29223F]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Category Slug *
              </label>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="e.g. electronics"
                required
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-violet-500 dark:border-white/10 dark:bg-[#29223F]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Image URL
              </label>
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-violet-500 dark:border-white/10 dark:bg-[#29223F]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Description
              </label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Category description"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-violet-500 dark:border-white/10 dark:bg-[#29223F]"
              />
            </div>

            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Category"
                  : "Create Category"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-600 hover:bg-gray-100 dark:border-white/20 dark:text-gray-300 dark:hover:bg-white/10"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
              {error}
            </p>
          )}

          {message && (
            <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-700 dark:bg-green-500/10 dark:text-green-300">
              {message}
            </p>
          )}
        </section>

        <section className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
          <div className="border-b border-gray-100 px-5 py-4 dark:border-white/10">
            <h2 className="font-semibold">All Categories</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center text-gray-500">
              Loading categories...
            </div>
          ) : categories.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              No categories found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-violet-50 text-gray-600 dark:bg-[#29223F] dark:text-gray-300">
                  <tr>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Slug</th>
                    <th className="px-5 py-4">Description</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                  {categories.map((category) => (
                    <tr
                      key={category._id}
                      className="hover:bg-violet-50/50 dark:hover:bg-white/5"
                    >
                      <td className="px-5 py-4 font-semibold">
                        <div className="flex items-center gap-3">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              className="h-11 w-11 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet-100 text-xl dark:bg-violet-500/20">
                              📦
                            </div>
                          )}
                          {category.name}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {category.slug}
                      </td>

                      <td className="max-w-xs px-5 py-4 text-gray-500">
                        {category.description || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            category.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {category.isActive ? "ACTIVE" : "INACTIVE"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(category)}
                            className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-600 hover:bg-violet-600 hover:text-white dark:bg-violet-500/10 dark:text-violet-400"
                          >
                            Edit
                          </button>

                          {category.isActive && (
                            <button
                              onClick={() => deleteCategory(category._id)}
                              className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-600 hover:text-white dark:bg-red-500/10 dark:text-red-400"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
