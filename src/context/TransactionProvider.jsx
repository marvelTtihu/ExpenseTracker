import { useState, useEffect } from "react"
import { TransactionContext } from "./TransactionContext"

export const TransactionProvider = ({children}) => {
    const [transactions, setTransactions] = useState(() => {
        const savedTransaction = localStorage.getItem("transactions");
        return savedTransaction ? JSON.parse(savedTransaction) : []
    })
    const [budgets, setBudgets] = useState(() => {
        const savedBudgets = localStorage.getItem("budgets");
        return savedBudgets ? JSON.parse(savedBudgets) : []
    })

    useEffect(() => {
        localStorage.setItem("transactions", JSON.stringify(transactions));
        localStorage.setItem("budgets", JSON.stringify(budgets));
    }, [transactions, budgets])

    const INCOME_CATEGORIES = [
        "Salary",
        "Freelance",
        "Business",
        "Investment",
        "Gift & Donations",
        "Others"
    ]
    
    const EXPENSE_CATEGORIES = [
        "Food & Drinks",
        "Groceries",
        "Transportation",
        "Housing",
        "Health",
        "Shopping",
        "Entertainment",
        "Education",
        "Travel",
        "Bills & Subscription",
        "Gift & Donations",
        "Others"
    ];


    const setBudget = (category, limit) => {
        setBudgets((prev) => {const exists = prev.some((budget) => budget.category === category);
        return exists
        ? prev.map((budget) => budget.category === category ? {...budget, limit} : budget)
        : [...prev, {id: Date.now(), category, limit}];
        });
    }

    const getSpent = (category) => {
        return transactions
            .filter((transaction) => transaction.category === category)
            .reduce((total, transaction) => total + Number(transaction.amount), 0);
    };

    const deleteBudget = (id) => {
        setBudgets((prev) => prev.filter((b) => b.id !== id));
    }

    const addTransaction = (newTransactions) => {
        setTransactions((prev) => [...prev, newTransactions]);
    }

    const editTransaction = (id, updatedTransaction) => {
        setTransactions((prev) => prev.map((item) => item.id === id ? {...item, ...updatedTransaction} : item))
    }

    const deleteTransaction = (id) => {
        setTransactions((prev) => prev.filter((item) => item.id !== id));
    }

    const expenseTotals = transactions
        .filter((item) => item.type === "expense")
        .reduce((acc, transaction) => {
        const category = transaction.category;
        const amount = transaction.amount;
        acc[category] = (acc[category] || 0) + amount;

        return acc;
    }, {})


    return(
        <TransactionContext value={{transactions, addTransaction, editTransaction, deleteTransaction, budgets, setBudget, deleteBudget, getSpent, expenseTotals, INCOME_CATEGORIES, EXPENSE_CATEGORIES}}>
            {children}
        </TransactionContext>
    )
}