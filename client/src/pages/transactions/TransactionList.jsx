import { Link } from "react-router-dom"
import TransactionTable from "../../components/transaction/TransactionTable"
import Pagination from "../../components/pagination/Pagination"
import FilterBar from "../../components/filters/FilterBar"
import { useTransactions } from "../../hooks/useTransaction"
import { deleteItemTransaction } from "../../services/transactionDelete.service"

const TransactionList = () => {
    const {
        data,
        pagination,
        filters,
        setFilters,
        loading,
        loadTransactions
    } = useTransactions()


     const handleDelete = async (id) => {
        if (!confirm("Yakin hapus transaksi ini?")) return

        await deleteItemTransaction(id)
        loadTransactions()
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-6">
            <div className="mx-auto max-w-screen-lg">
                
                {/* ================= HEADER ================= */}
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">
                            Transactions
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Track your income and expenses accurately.
                        </p>
                    </div>

                    <Link
                        to="/transaction"
                        className="inline-flex items-center justify-center rounded-lg
                        bg-gray-900 px-5 py-2 text-sm font-medium text-white
                        hover:bg-black focus:ring-2 focus:ring-gray-900/20"
                    >
                        Create Transaction
                    </Link>
                </div>

                {/* ================= FILTER ================= */}
                <FilterBar
                    filters={filters}
                    setFilters={setFilters}
                />

                {/* ================= TABLE ================= */}
                <div className="mt-4">
                    <TransactionTable
                        transactions={data}
                        loading={loading}
                         onDelete={handleDelete}
                    />
                </div>

                {/* ================= PAGINATION ================= */}
                <Pagination
                    page={pagination?.page}
                    totalPages={pagination?.totalPages}
                    onChange={(page) =>
                        setFilters(prev => ({
                            ...prev,
                            page
                        }))
                    }
                />
            </div>
        </div>
    )
}

export default TransactionList
