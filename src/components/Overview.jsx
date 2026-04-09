import { TrendingUp, TrendingDown, Wallet, Calendar } from "lucide-react";
import PropTypes from "prop-types";
import { formatCurrency } from "../utils/formatCurrency";

export default function Overview({ income, expense, balance, weekTotal = 0 }) {
  console.log("Rendering Overview. income:", income, "expense:", expense); // typical student trace

  return (
    <div className="flex flex-col gap-5">
      {/* Hero Balance Card */}
      <div className="bg-[#1a1c24] rounded-2xl p-6 shadow-md border-b-4 border-indigo-500">
        <div className="flex items-center gap-3 mb-2">
          <Wallet size={24} className="text-gray-400" />
          <h2 className="text-lg font-medium text-gray-300">Total Balance</h2>
        </div>
        <div className={`text-4xl font-extrabold tracking-tight ${balance >= 0 ? "text-green-400" : "text-red-500"}`}>
          {formatCurrency(balance)}
        </div>
      </div>

      {/* Row of stats */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Income Card */}
        <div className="flex-1 bg-gray-800 rounded-lg py-4 px-5 border border-green-900/30">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-gray-400">Total Income</span>
            <TrendingUp size={16} className="text-green-400" />
          </div>
          <div className="text-xl font-bold text-green-300">
            +{formatCurrency(income)}
          </div>
        </div>

        {/* Expense Card */}
        <div className="flex-1 bg-slate-800 rounded-md p-4 border border-red-900/30">
          <div className="flex justify-between items-start">
            <span className="text-[13px] text-gray-400 uppercase">Expenses</span>
            <TrendingDown size={18} className="text-red-400" />
          </div>
          <div className="text-2xl mt-1 text-red-300">
            -{formatCurrency(expense)}
          </div>
        </div>

        {/* Custom Feature Card */}
        <div className="flex-1 bg-[#1e2029] rounded-xl p-5 border-l-2 border-blue-500">
          <div className="flex items-center gap-2 mb-1">
            <Calendar size={14} className="text-blue-400" />
            <span className="text-sm font-semibold text-gray-300">Spent This Week</span>
          </div>
          <div className="text-lg font-bold text-blue-200 mt-2">
            {formatCurrency(weekTotal)}
          </div>
        </div>
      </div>
    </div>
  );
}

Overview.propTypes = {
  income: PropTypes.number.isRequired,
  expense: PropTypes.number.isRequired,
  balance: PropTypes.number.isRequired,
  weekTotal: PropTypes.number
};
