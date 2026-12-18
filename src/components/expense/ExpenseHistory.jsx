import TransactionHistory from "../shared/TransactionHistory";
import { useTransaction } from "../../hooks/useTransaction";

const ExpenseHistory = () => {
    const { EXPENSE_CATEGORIES } = useTransaction();

    return(
        <div className="mt-6">
            <TransactionHistory categories={EXPENSE_CATEGORIES} label="Expense" type="expense"/> 
        </div>
    );
}

export default ExpenseHistory;