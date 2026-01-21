const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-black via-neutral-950 to-black text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              MyFin<span className="text-emerald-400">Sight</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400 max-w-sm">
              Personal finance tracker modern dengan visualisasi data
              dan prediksi pengeluaran berbasis Machine Learning.
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-5">
              Features
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                'Expense Tracking',
                'Budget Management',
                'Financial Visualization',
                'ML Expense Prediction',
              ].map((item) => (
                <li
                  key={item}
                  className="group flex items-center gap-2 cursor-default"
                >
                  <span className="h-[2px] w-0 bg-emerald-400 transition-all duration-300 group-hover:w-4" />
                  <span className="group-hover:text-white transition">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-5">
              Tech Stack
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="hover:text-white transition">
                MERN Stack (MongoDB · Express · React · Node.js)
              </li>
              <li className="hover:text-white transition">
                FastAPI · Python
              </li>
              <li className="hover:text-white transition">
                Machine Learning Model
              </li>
              <li className="hover:text-white transition">
                Microservice Architecture
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-14 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

        {/* Bottom */}
        <div className="mt-6 text-center">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} FinSight · Crafted for learning & portfolio
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
