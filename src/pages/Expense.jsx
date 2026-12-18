import ExpenseHistory from "../components/expense/ExpenseHistory";
import ExpenseForm from "../components/expense/ExpenseForm";

const Expense = () => {

    return(
        <main className="min-h-dvh bg-slate-100">
            <section className="max-w-5xl mx-auto px-4 py-8 md:px-8">
                <h2 className="text-2xl md:text-4xl font-bold">Expense</h2>
                <p className="font-sm mt-2 tracking-wider">Manage your expense</p>
                <ExpenseForm /> 
                <ExpenseHistory />
            </section>
        </main>
    );
}

export default Expense;