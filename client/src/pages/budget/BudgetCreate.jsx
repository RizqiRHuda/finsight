import { useState } from "react"
import { createBudget } from "../../services/createBudget.service"
import { Link } from "react-router-dom"

const BudgetCreate = () => {
  const [form, setForm] = useState({
    month: "",
    year: "",
    category: "",
    limit: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    try {
      setLoading(true)

      await createBudget({
        month: Number(form.month),
        year: Number(form.year),
        category: form.category.trim(),
        limit: Number(form.limit),
      })

      alert("Budget created successfully")

      setForm({
        month: "",
        year: "",
        category: "",
        limit: ""
      })
    } catch (err) {
      setError(err.message || "Failed to create budget")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white px-4 py-10">
      <div className="mx-auto max-w-screen-lg">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black">
            Create Budget
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Set a monthly spending limit per category.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Month & Year */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-black">
                  Month
                </label>
                <input
                  type="number"
                  name="month"
                  min="1"
                  max="12"
                  required
                  value={form.month}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black">
                  Year
                </label>
                <input
                  type="number"
                  name="year"
                  min="2000"
                  required
                  value={form.year}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-black focus:outline-none"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-black">
                Category
              </label>
              <input
                type="text"
                name="category"
                required
                placeholder="e.g. Food, Transport"
                value={form.category}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-black focus:outline-none"
              />
            </div>

            {/* Limit */}
            <div>
              <label className="block text-sm font-medium text-black">
                Monthly Limit
              </label>
              <input
                type="number"
                name="limit"
                min="0"
                required
                placeholder="e.g. 2000000"
                value={form.limit}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-black focus:outline-none"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
              <Link
                to="/budget-list"
                className="text-sm text-gray-600 hover:text-black"
              >
                ← Back to budgets
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-black px-6 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Budget"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default BudgetCreate
