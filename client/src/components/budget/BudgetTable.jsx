import { Link } from "react-router-dom"

const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
]

const BudgetTable = ({ budgets = [], loading, onDelete }) => {
    if (loading) {
        return (
            <div className="rounded-xl bg-white p-6 text-center text-sm text-gray-500 shadow-sm ring-1 ring-gray-200">
                Loading budgets...
            </div>
        )
    }

    if (!budgets.length) {
        return (
            <div className="rounded-xl bg-white p-6 text-center text-sm text-gray-500 shadow-sm ring-1 ring-gray-200">
                No budget data found
            </div>
        )
    }

    return (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
            <table className="min-w-full border-collapse">
                <thead className="bg-gray-900 text-white">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase">
                            Period
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase">
                            Category
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase">
                            Limit
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase">
                            Action
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                    {budgets.map((item) => (
                        <tr key={item._id} className="hover:bg-gray-50">
                            {/* Period */}
                            <td className="px-4 py-3 text-sm text-gray-700">
                                {MONTHS[item.month - 1]} {item.year}
                            </td>

                            {/* Category */}
                            <td className="px-4 py-3 text-sm text-gray-700">
                                {item.category}
                            </td>

                            {/* Limit */}
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                Rp {Number(item.limit).toLocaleString("id-ID")}
                            </td>

                            {/* Action */}
                            <td className="px-4 py-3 text-sm">
                                <div className="flex gap-2">
                                    <Link
                                        to={`/budget/${item._id}/edit`}
                                        className="inline-flex items-center justify-center rounded-lg border border-neutral-900 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-800"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        onClick={() => onDelete(item._id)}
                                        className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-100"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default BudgetTable
