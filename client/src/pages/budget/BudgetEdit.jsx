import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useEditBudget } from "../../hooks/useEditBudget"
import { Link } from "react-router-dom"
import { getBudgetShow } from "../../services/budgetDetail.service"

const BudgetEdit = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const { editBudget, loading, error } = useEditBudget()

    const [form, setForm] = useState({
        month: "",
        year: "",
        category: "",
        limit: "",
        alertThreshold: 0.8,
    });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await getBudgetShow(id);
                const data = res.data;

                setForm({
                    month: data.month,
                    year: data.year,
                    category: data.category,
                    limit: data.limit,
                    alertThreshold: data.alertThreshold,
                });
            } catch (err) {
                console.error(err);
            }
        };

        fetchDetail();
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault();
        await editBudget(id, form);
        navigate("/budget-list");
    }

    return (
        <div className="min-h-screen bg-neutral-100 flex items-center justify-center px-4">
            <div className="w-full max-w-screen-md bg-white rounded-2xl shadow-xl border border-neutral-200">
                {/* Header */}
                <div className="px-6 py-5 border-b border-neutral-200">
                    <h1 className="text-xl font-semibold text-neutral-900">
                        Edit Budget
                    </h1>
                    <p className="text-sm text-neutral-500 mt-1">
                        Update pengaturan anggaran bulanan Anda
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
                    {/* Month & Year */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">
                                Month
                            </label>
                            <input
                                type="number"
                                name="month"
                                value={form.month}
                                onChange={handleChange}
                                min="1"
                                max="12"
                                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">
                                Year
                            </label>
                            <input
                                type="number"
                                name="year"
                                value={form.year}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                                required
                            />
                        </div>
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                            Category
                        </label>
                        <input
                            type="text"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                            placeholder="e.g. Food, Transport"
                            required
                        />
                    </div>

                    {/* Limit */}
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                            Budget Limit
                        </label>
                        <input
                            type="number"
                            name="limit"
                            value={form.limit}
                            onChange={handleChange}
                            min="0"
                            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                            placeholder="Rp 0"
                            required
                        />
                    </div>

                    {/* Alert Threshold */}
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                            Alert Threshold
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="1"
                            name="alertThreshold"
                            value={form.alertThreshold}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                        />
                        <p className="text-xs text-neutral-500 mt-1">
                            Contoh: 0.8 = notifikasi saat 80% anggaran terpakai
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="rounded-lg bg-neutral-900 text-white text-sm px-4 py-2">
                            {error}
                        </div>
                    )}

                    {/* Action */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200">
                        <Link
                            to="/budget-list"
                            className="px-4 py-2 text-sm rounded-lg border border-neutral-300 text-neutral-700 hover:bg-neutral-100"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2 text-sm rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-60"
                        >
                            {loading ? "Saving..." : "Update Budget"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )

}

export default BudgetEdit