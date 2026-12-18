import IncomeForm from "../components/income/IncomeForm";
import IncomeHistory from "../components//income/IncomeHistory"

const Income = () => {
    return(
        <main className="min-h-dvh bg-slate-100">
            <section className="max-w-5xl mx-auto px-4 py-8 md:px-8 ">
                <h2 className="text-2xl md:text-4xl font-bold">Income</h2>
                <p className="font-sm mt-2 tracking-wider">Check your Income</p>
                    <IncomeForm />
                    <IncomeHistory />
            </section>
        </main>
    );
}

export default Income;