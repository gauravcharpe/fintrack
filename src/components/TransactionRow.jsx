import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDateShort } from "../utils/dateHelpers";
import { CATEGORY_COLORS } from "../constants/categories";

export default function TransactionRow({ transaction, onEdit, onDelete, isLatest = false }) {
  const { id, type, amount, category, description, date } = transaction;

  return (
    <div className={`group flex flex-col md:flex-row justify-between items-start md:items-center p-4 mb-2 rounded-lg border-l-4 transition-all ${
      isLatest 
        ? "bg-[#182030] border-l-blue-400" 
        : "bg-transparent hover:bg-white/5 border-l-transparent"
    }`}>
      
      <div className="flex gap-3 w-full md:w-auto">
        <div className={`mt-1.5 w-2.5 h-2.5 rounded flex-shrink-0 ${type === "income" ? "bg-green-500" : "bg-red-500"}`} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-sm`} 
                  style={{ color: CATEGORY_COLORS[category], backgroundColor: `${CATEGORY_COLORS[category]}15` }}>
              {category}
            </span>
            {isLatest && <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 rounded">NEW</span>}
          </div>
          <p className="text-base text-gray-100 font-medium leading-tight mt-1">{description}</p>
          <span className="text-[12px] text-gray-500 block mt-0.5">{formatDateShort(date)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between w-full md:w-auto mt-3 md:mt-0 ml-0 md:ml-6">
        <span className={`text-lg font-bold pr-4 ${type === "income" ? "text-green-400" : "text-red-400"}`}>
          {type === "income" ? "+" : "-"}{formatCurrency(amount)}
        </span>
        
        <div className="flex gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(transaction)}
            className="p-2 bg-gray-800 rounded hover:bg-gray-700 text-gray-400 hover:text-white"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-2 bg-red-900/40 rounded hover:bg-red-900/80 text-red-300"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
