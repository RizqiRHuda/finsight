import { useState } from "react";
import { transactionCreate } from "../../services/transactionCreate.service"
import { Link } from "react-router-dom"

const TransactionCreate = () => {
  // const navigate = useNavigate()
  const [form, setForm] = useState({
    type: "expense",
    category: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!form.category || !form.amount) {
      return setError('Category and amount are required')
    }

    try {
      setLoading(true)

      await transactionCreate({
        ...form,
        amount: Number(form.amount),
      })

      alert('Transaction created')

      setForm({
        type: 'expense',
        category: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        note: '',
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-screen-lg">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            New Transaction
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Record your income or expense clearly and accurately.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Transaction Type */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Transaction Type
              </label>
              <div className="flex rounded-lg bg-gray-100 p-1">
                {["income", "expense"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm({ ...form, type })}
                    className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition
                      ${form.type === type
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    {type === "income" ? "Income" : "Expense"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              {/* Category */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Food, Salary, Transport"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                    focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                />
              </div>
            </div>

            {/* Grid Fields */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Amount */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Amount
                </label>
                <input
                  type="number"
                  name="amount"
                  min="0"
                  value={form.amount}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                    focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                />
              </div>

              {/* Date */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                    focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                />
              </div>
            </div>


            {/* Note */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Note <span className="text-gray-400">(optional)</span>
              </label>
              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                rows="3"
                maxLength={255}
                placeholder="Additional details about this transaction"
                className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm
                  focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
              />
              <p className="mt-1 text-xs text-gray-400">Max 255 characters</p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t pt-5">
              <Link
                to="/transaction-list"
                className="inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 border"
              >
                Back
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white
                  hover:bg-black focus:ring-2 focus:ring-gray-900/20"
              >
                {loading ? 'Saving...' : 'Save Transaction'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default TransactionCreate;
