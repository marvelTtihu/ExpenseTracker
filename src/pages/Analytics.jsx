import ExpenseBarChart from "../components/charts/ExpenseBarChart";
import ExpensePieChart from "../components/charts/ExpensePieChart";

const Analytics = () => {
  return (
    <section className="min-h-dvh bg-slate-100">
      <section className="max-w-5xl mx-auto px-4 py-8 md:px-8 lg:px-0">
        <h2 className="text-2xl md:text-4xl font-bold">Analytics</h2>
        <p className="font-sm tracking-wider my-2">Data overview</p>
        <section className="grid grid-cols-5 grid-rows-5 gap-4">
          <article className="col-span-3 rows-span-3"> 
            <ExpenseBarChart />
          </article>
          <article className="col-span-3 row-span-2">
            <ExpensePieChart />
          </article>
        </section>
      </section>
    </section>
  );
};

export default Analytics;
