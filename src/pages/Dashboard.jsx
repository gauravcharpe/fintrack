import { useMemo } from "react";
import { useFinance } from "../hooks/useFinance";
import PageWrapper from "../components/PageWrapper";
import Overview from "../components/Overview";
import LatestActivity from "../components/LatestActivity";
import SpendingAlerts from "../components/SpendingAlerts";
import SpendingPieChart from "../components/SpendingPieChart";
import IncomeExpenseBar from "../components/IncomeExpenseBar";
import { getLastNMonths, getShortMonthLabel } from "../utils/dateHelpers";

export default function Dashboard() {
  const { activeMonth, getMonthlyTotals, getSpentByCategory, getMonthlyTransactions } = useFinance();

  const { income, expense, balance } = getMonthlyTotals(activeMonth);

  const monthTxns = getMonthlyTransactions(activeMonth);
  const weekTotal = useMemo(() => {
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return monthTxns
      .filter(t => t.type === 'expense' && t.createdAt >= oneWeekAgo)
      .reduce((sum, t) => sum + t.amount, 0);
  }, [monthTxns]);

  const spentByCategory = getSpentByCategory(activeMonth);
  const pieData = useMemo(
    () =>
      Object.entries(spentByCategory)
        .filter(([, v]) => v > 0)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value),
    [spentByCategory]
  );

  const barData = useMemo(() => {
    const months = getLastNMonths(6, activeMonth);
    return months.map((m) => {
      const totals = getMonthlyTotals(m);
      return {
        month: getShortMonthLabel(m),
        income: totals.income,
        expense: totals.expense,
      };
    });
  }, [activeMonth, getMonthlyTotals]);

  return (
    <PageWrapper title="Dashboard">
      <div className="space-y-8 mt-2">
        <Overview income={income} expense={expense} balance={balance} weekTotal={weekTotal} />

        <div className="flex flex-col lg:flex-row gap-5">
          {/* Main Column */}
          <div className="flex-1 space-y-6">
            <div className="bg-[#1c1d26] rounded-md p-4 pt-6 shadow border-l-[3px] border-l-blue-500">
              <h3 className="text-base font-bold text-gray-200 mb-3 ml-2">Income vs Expenses Tracking</h3>
              <IncomeExpenseBar data={barData} />
            </div>

            <div className="mt-4">
              <LatestActivity />
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="w-full lg:w-[35%] flex flex-col gap-6 mt-4 lg:mt-0">
            <div className="bg-slate-800/80 rounded border border-gray-700 p-5">
              <h3 className="text-sm font-semibold text-gray-300 mb-5">Categorical Spend</h3>
              <div className="scale-95 transform">
                <SpendingPieChart data={pieData} />
              </div>
            </div>

            <div className="mt-2">
              <SpendingAlerts />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
