import ExpenseBarChart from "../components/charts/ExpenseBarChart";
import ExpensePieChart from "../components/charts/ExpensePieChart";

const Analytics = () => {
  return (
    <main className="min-h-dvh bg-slate-100">
      <section className="max-w-5xl mx-auto px-4 py-8 md:px-8 lg:px-0">
        <h2 className="text-2xl md:text-4xl font-bold">Analytics</h2>
        <p className="font-sm tracking-wider my-2">Data overview</p>
        <section>
          <article> 
            <ExpensePieChart />
          </article>
          <article>
            <ExpenseBarChart />
          </article>
        </section>
      </section>
    </main>
  );
};

export default Analytics;
