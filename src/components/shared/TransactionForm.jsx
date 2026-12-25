import { useState } from "react";
import { useTransaction } from "../../hooks/useTransaction";
import Button from "../ui/Button";
import Dropdown from "../ui/Dropdown";

const TransactionForm = ({ categories, label, type, prevData = null, onClose }) => {
  const { addTransaction, editTransaction } = useTransaction();

  const [name, setName] = useState(prevData?.name || "");
  const [category, setCategory] = useState(prevData?.category || "");
  const [amount, setAmount] = useState( prevData ? String(prevData.amount) : "");
  const [desc, setDesc] = useState(prevData?.desc || "");
  const [isOpen, setIsOpen] = useState(Boolean(prevData));


  const openForm = () => setIsOpen(true);
  const closeForm = () => {
    setIsOpen(false);
    setName("");
    setCategory("");
    setAmount("");
    setDesc("");

    if(onClose) onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const transactionData = {
      name,
      type,
      category,
      amount: Number(amount),
      desc,
    };

    if(prevData){
      editTransaction(prevData.id, transactionData)
    } else {
      addTransaction({
          id: Date.now(),
          ...transactionData
      })
    }

    setName("");
    setCategory("");
    setAmount("");
    setDesc("");

    closeForm();
  };

  return (
    <>
      {!prevData && <div className="relative">
        <Button onClick={openForm} className="absolute top-6 right-4 py-1 px-4 bg-black text-white rounded-4xl cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-800" label="Add +"/>
      </div>}

      {isOpen && (
        <article
          onClick={closeForm}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <article className="mb-6 flex items-center justify-between">
              <h3
                id="title"
                className="text-xl font-bold text-slate-800"
              >
                {label}
              </h3>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close form"
                className="rounded-lg px-3 py-1 text-2xl text-slate-500 hover:bg-slate-100"
              >

              </button>
            </article>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <article>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium"
                >
                  Name*
                </label>

                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Transaction name..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </article>
              
              {/* Categories */}
              <article>
              <label className="block text-sm font-medium mb-1">Categories*</label>
              <Dropdown 
              options={categories}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="cursor-pointer w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500"
              placeholder="Select category..."
              required
              />
              </article>

              {/* Amount */}
              <article>
                <label
                  htmlFor="amount"
                  className="mb-1 block text-sm font-medium"
                >
                  Amount*
                </label>

                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0.01"
                  step="any"
                  required
                  placeholder="How much?"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </article>

              {/* Description */}
              <article>
                <label
                  htmlFor="description"
                  className="mb-1 block text-sm font-medium"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Optional..."
                  rows={3}
                  className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </article>

              <article className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-black px-4 py-2 font-medium text-white transition duration-300 ease-in-out hover:bg-gray-700 cursor-pointer"
                >
                  {prevData ? "Update" : "Add"}
                </button>
              </article>
            </form>
          </article>
        </article>
      )}
    </>
  );
};

export default TransactionForm;
