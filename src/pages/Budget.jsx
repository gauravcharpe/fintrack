import { useFinance } from "../hooks/useFinance";
import PageWrapper from "../components/PageWrapper";
import BudgetForm from "../components/BudgetForm";
import BudgetOverview from "../components/BudgetOverview";
import { getMonthLabel } from "../utils/dateHelpers";

export default function Budget() {
  const {
    activeMonth,
    getMonthBudgets,
    getSpentByCategory,
    setBudget,
    deleteBudget,
  } = useFinance();

  const monthBudgets = getMonthBudgets(activeMonth);
  const spentByCategory = getSpentByCategory(activeMonth);

  const handleSave = (category, limit) => {
    setBudget(category, activeMonth, limit);
  };

  const handleDelete = (category) => {
    // console.log("Deleting budget:", category)
    deleteBudget(category, activeMonth);
  };

  return (
    <PageWrapper title="Budget">
      <div className="space-y-6">
        <div className="bg-gray-800 rounded-xl p-5 shadow border border-gray-700/50">
          <h3 className="text-sm font-semibold text-white mb-1">
            Set Budget for {getMonthLabel(activeMonth)}
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Define spending limits per category. Warnings appear at 80%, alerts at 100%.
          </p>
          <BudgetForm existingBudgets={monthBudgets} onSave={handleSave} />
        </div>

        <div className="mt-8 ml-1">
          <h3 className="text-sm font-semibold text-gray-200 mb-3">
            Your Budget Tracker ({monthBudgets.length} sets config'd)
          </h3>
          <BudgetOverview
            budgets={monthBudgets}
            spentByCategory={spentByCategory}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </PageWrapper>
  );
}
