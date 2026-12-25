import { formatRupiah } from "../../utils/format";
import { useTransaction } from "../../hooks/useTransaction";
import { useState } from "react";
import Button from "../ui/Button";
import Dropdown from "../ui/Dropdown";
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import TransactionForm from "./TransactionForm";

const editIcon = <FaRegEdit />
const deleteIcon = <MdOutlineDelete />

const TransactionHistory = ({categories, label, type}) => {
  const { transactions, deleteTransaction } = useTransaction();
  const [ editingItem, setEditingItem] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState("");


  const filteredTransaction = transactions.filter((item) => {
    const selectedType = !type || item.type === type;

    const selectedCategory = selectedOptions === "" || item.category === selectedOptions;

    return selectedType && selectedCategory;
  })

  return (
    <section className="space-y-4">
        <Dropdown 
        value={selectedOptions}
        onChange={(e) => setSelectedOptions(e.target.value)}
        options={categories}
        placeholder="All Categories"
        />
      <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <article className="overflow-x-auto">
          <table className="w-full min-w-[450px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr className="px-4 py-2 md:px-6 font-semibold">
                <th className="px-4 py-2 md:px-6 font-semibold">{label}</th>
                <th className="px-4 py-2 md:px-6 font-semibold">Category</th>
                <th className="px-4 py-2 md:px-6 font-semibold">Amount</th>
                <th className="px-4 py-2 md:px-6 font-semibold">Description</th>
                <th className="px-4 py-2 md:px-6 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransaction.length === 0 ? (
                <tr>
                  <td className="text-slate-500 px-4 py-4 md:px-6">Nothing yet, set one.</td>
                </tr>
              ) : (
                filteredTransaction.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50">

                    <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-800 md:px-6">
                      {item.name}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 md:px-6">
                      <span className="inline-flex rounded-full bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
                        {item.category}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 font-semibold tabular-nums text-slate-800 md:px-6">
                      {formatRupiah(item.amount)}
                    </td>

                    <td className="max-w-56 px-4 py-4 text-slate-500 md:px-6">
                      <span className="line-clamp-2">
                        {item.desc || "-"}
                      </span>
                    </td>
                    <td className="flex gap-4 px-4 py-4 md:px-6">
                      <Button icon={deleteIcon} onClick={() => deleteTransaction(item.id)} className="cursor-pointer font-medium text-red-600 px-3 py-1 md:px-4 bg-red-200 rounded-xl transition-all hover:text-red-700 hover:bg-red-300"/>
                      <Button icon={editIcon} onClick={() => setEditingItem(item)}className="cursor-pointer font-medium bg-slate-800 text-slate-100 px-3 py-1 md:px-4 rounded-xl" 
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </article>
      </article>

      <div>
        {editingItem && 
          <TransactionForm
            key={editingItem.id}
            categories={categories}
            label={label}
            type={type}
            prevData={editingItem}
            onClose={() => setEditingItem(null)}
          />
        }
      </div>
    </section>
  );
};

export default TransactionHistory;
