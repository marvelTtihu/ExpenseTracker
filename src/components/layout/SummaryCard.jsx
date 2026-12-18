import { useTransaction } from "../../hooks/useTransaction";
import { formatRupiah } from "../../utils/format";

const SummaryCard = () => {
  const { transactions, budgets } = useTransaction();

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalBudgets = budgets.length;

  return (
    <section>
      <div className="p-4 mx-auto max-w-6xl">
      <article className="mx-auto grid grid-cols-1 gap-5 px-4 py-4 sm:grid-cols-2 lg:grid-cols-3 bg-white rounded-2xl">
        <article className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <div>
          <h2 className="text-slate-500">Montly Expense</h2>
          </div>
          <p className="mt-3 font-bold text-xl">
            {formatRupiah(totalExpenses)}
          </p>
        </article>

        <article className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <h2 className="text-slate-500">Montly Income</h2>
          <p className="mt-3 font-bold text-xl">{formatRupiah(totalIncome)}</p>
        </article>

        <article className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <h2 className="text-slate-500">Total of budgets </h2>
          <p className="mt-3 font-bold text-xl">{totalBudgets}<span className="text-gray-400 text-sm font-normal"> budgets</span></p>
        </article>
      </article>
      </div>
    </section>
  );
};

export default SummaryCard;
