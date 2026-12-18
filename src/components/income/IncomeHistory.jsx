import TransactionHistory from "../shared/TransactionHistory";
import { useTransaction } from "../../hooks/useTransaction";

const IncomeHistory = () => {
    const {INCOME_CATEGORIES} = useTransaction()
    
    return(
        <div className="mt-6">
            <TransactionHistory label="Income" categories={INCOME_CATEGORIES} type="income"/>
        </div>
    );
}

export default IncomeHistory;