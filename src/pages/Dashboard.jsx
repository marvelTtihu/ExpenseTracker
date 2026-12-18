import ExpenseHistory from "../components/expense/ExpenseHistory"
import SummaryCard from "../components/layout/SummaryCard";
import { Link } from "react-router";

const Dashboard = () => {

return(  
    <main className="min-h-dvh bg-slate-100">
        <section className="max-w-5xl mx-auto px-4 py-8 md:px-8">
        <h2 className="text-2xl md:text-4xl font-bold">Dashboard</h2>
        <p className="font-sm tracking-wider mt-3">Hey there, look up for your money.</p>
            <section className="mt-5 space-y-8">
                <SummaryCard />
                <article>
                    <h2 className="text-2xl font-bold mb-4">Recent Expenses</h2>
                    <div className="mb-4">
                        <Link to="/expense" className="bg-black text-sm text-white py-2 px-6 rounded-2xl transition-colors duration-300 ease-in-out hover:bg-gray-700">             
                            <button className="cursor-pointer">Add →</button>
                        </Link>
                    </div>
                    <ExpenseHistory />
                </article>
            </section>  
        </section>
    </main>
   );
}

export default Dashboard;