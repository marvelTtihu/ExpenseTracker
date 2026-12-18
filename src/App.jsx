import { Route, Routes } from "react-router";

import Sidebar from "./components/layout/Sidebar";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Expense from "./pages/Expense";
import Income from "./pages/Income";
import Budget from "./pages/Budget"

const App = () => {

    return(
        <div className="flex">
                <Sidebar />

            <main className="flex-1"> 
                <Routes>
                    <Route path="/" element={<Dashboard />}/>
                    <Route path="/expense" element={<Expense />}/>
                    <Route path="/income" element={<Income />}/>
                    <Route path="/budget" element= {<Budget />} />
                     <Route path="/analytics" element={<Analytics /> } />
                </Routes>
            </main>
        </div>
    );
}

export default App;