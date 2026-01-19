import { Link } from "react-router-dom"
import BudgetTable from "../../components/budget/BudgetTable"
import { useBudget } from "../../hooks/useBudget"
import { deleteItemBudget } from "../../services/deleteBudget.service"
import FilterBar from "../../components/filters/FilterBar"
import Pagination from "../../components/pagination/Pagination"


const BudgetList = () => {
    const {
        data,
        pagination,
        filters,
        setFilters,
        loading,
       loadBudgets
    } = useBudget()

    const handleDelete = async (id) => {
        if (!confirm("Yakin hapus budget ini?")) return

        await deleteItemBudget(id)
        loadBudgets()
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-6">
            <div className="mx-auto max-w-screen-lg">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">
                            Budgets
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Plan your budget accurately
                        </p>
                    </div>

                    <Link
                        to="/budget"
                        className="inline-flex items-center justify-center rounded-lg
                        bg-gray-900 px-5 py-2 text-sm font-medium text-white
                        hover:bg-black focus:ring-2 focus:ring-gray-900/20"
                    >
                        Create Budget
                    </Link>
                </div>

             

                <div className="mt-4">
                    <BudgetTable
                        budgets={data}
                        loading={loading}
                        onDelete={handleDelete}
                    />
                </div>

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

export default BudgetList