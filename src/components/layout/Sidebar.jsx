import { FaBars } from "react-icons/fa6";
import { MdDashboard } from "react-icons/md";
import { FaTable } from "react-icons/fa";
import { BsPiggyBankFill } from "react-icons/bs";
import { IoWallet } from "react-icons/io5";
import { NavLink } from "react-router";
// import { FaMoneyCheck } from "react-icons/fa6";
import { useState } from "react";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);

    const navItems = [
        { to: "/", name: "Dashboard", icon: <MdDashboard />, end: true},
        { to: "/expense", name: "Expense", icon: <IoWallet />},
        // { to: "/budget", name: "Budget", icon: <FaMoneyCheck />},
        {to: "/income", name: "Income", icon: <BsPiggyBankFill /> },
        { to: "/analytics", name: "Analytics", icon: <FaTable />},
    ]

    return(
            <aside className={`min-h-screen flex flex-col shrink-0 transition-all duration-300 overflow-hidden ${isOpen ? "w-64" : "w-20"} relative`}>
                <header className="flex items-center justify-between p-4 border-b border-slate-800">
                    <h2 className={`font-bold text-xl tracking-wider transition-opacity duration-200 ${
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none w-0"
                }`}>LOGO</h2>
                    <button 
                        onClick={() => setIsOpen((prev) => !prev)} 
                        className="p-2 text-2xl rounded-lg hover:bg-slate-800 hover:text-white active:bg-slate-800 active:text-white transition-colors cursor-pointer mr-1"
                        aria-label="Toggle Sidebar">
                        <FaBars />
                    </button>    
                </header>

                <nav className="flex flex-col px-4 py-2 my-4 gap-y-6 text-[1.2rem]">
                    {navItems.map((item) => (
                        <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex items-center gap-2 px-3 py-3 rounded-lg transition-colors duration-200 ease-in-out hover:bg-slate-800 hover:text-white group text-base ${isActive ? "bg-slate-800 text-white" : "bg-white text-black" }`}>
                            <span className="text-2xl shrink-0">{item.icon} </span>
                            <span className={`${isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 pointer-events-none"}`}>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

    );
}

export default Sidebar;