import { Link } from "react-router-dom"

const TransactionTable = ({ transactions, onDelete }) => {
    const formatCurrency = (amount) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR"
        }).format(amount)
    return (
        <div>
            <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
                <table className="min-w-full border-collapse">
                    <thead className="bg-gray-900 text-white">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                Date
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                Type
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                Category
                            </th>
                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider">
                                Amount
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                Note
                            </th>
                            <th>
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {transactions.map((trx) => (
                            <tr
                                key={trx._id}
                                className="hover:bg-gray-50 transition"
                            >
                                <td className="px-4 py-3 text-sm text-gray-700">
                                    {new Date(trx.date).toLocaleDateString("id-ID")}
                                </td>

                                <td className="px-4 py-3">
                                    <span
                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium
                                            ${trx.type === "income"
                                                ? "bg-gray-900 text-white"
                                                : "bg-gray-200 text-gray-900"
                                            }`}
                                    >
                                        {trx.type}
                                    </span>
                                </td>

                                <td className="px-4 py-3 text-sm text-gray-800">
                                    {trx.category}
                                </td>

                                <td className="px-4 py-3 text-right text-sm font-medium text-gray-900">
                                    {formatCurrency(trx.amount)}
                                </td>

                                <td className="px-4 py-3 text-sm text-gray-600">
                                    {trx.note || "-"}
                                </td>
                                <td className="px-4 py-3 text-sm text-neutral-700">
                                    <div className="flex items-center gap-2">
                                        {/* Edit */}
                                        <Link
                                            to={`/transaction/${trx._id}/edit`}
                                            className="
                                            inline-flex items-center
                                            rounded-lg
                                            bg-neutral-900
                                            px-3 py-1.5
                                            text-xs font-medium text-white
                                            shadow-sm
                                            transition
                                            hover:bg-neutral-800
                                        "
                                        >
                                            Edit
                                        </Link>

                                        {/* Delete */}
                                        <button
                                            onClick={() => onDelete(trx._id)}
                                            className="
                                                inline-flex items-center
                                                rounded-lg
                                                border border-neutral-300
                                                bg-white
                                                px-3 py-1.5
                                                text-xs font-medium text-neutral-700
                                                transition
                                                hover:border-neutral-900
                                                hover:text-neutral-900
                                            "
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </td>


                            </tr>
                        ))}

                        {transactions.length === 0 && (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="px-4 py-6 text-center text-sm text-gray-500"
                                >
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )

}

export default TransactionTable