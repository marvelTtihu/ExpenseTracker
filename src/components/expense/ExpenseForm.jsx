import TransactionForm from "../shared/TransactionForm";
import { useTransaction } from "../../hooks/useTransaction";

const ExpenseForm = () => {
    const{ EXPENSE_CATEGORIES } = useTransaction();

    return(
        <>
            <TransactionForm label={"Add new Expense"} categories={EXPENSE_CATEGORIES} type="expense"/>
        </>
    );
}

export default ExpenseForm;