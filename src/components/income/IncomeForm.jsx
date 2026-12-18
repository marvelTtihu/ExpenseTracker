import TransactionForm from "../shared/TransactionForm"
import { useTransaction } from "../../hooks/useTransaction";

const IncomeForm = () => {
    const { INCOME_CATEGORIES } = useTransaction()

    return(
        <>
            <TransactionForm label={"Add new Income"} categories={INCOME_CATEGORIES} type="income"/>
        </>
    );
}

export default IncomeForm;