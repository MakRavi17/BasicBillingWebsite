import { useState } from "react";

export default function App() {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10));
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!name.trim() || !price) return;
    setItems(prev => [...prev, {
      id: crypto.randomUUID(),
      name: name.trim(),
      price: parseFloat(price || 0),
      discount: parseFloat(discount || 0)
    }]);
    setName(""); setPrice(""); setDiscount("");
  };

  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));

  const subTotal = items.reduce((s,i)=> s + i.price, 0);
  const totalDiscount = items.reduce((s,i)=> s + i.discount, 0);
  const grandTotal = Math.max(0, subTotal - totalDiscount);

  return (
    <div className="min-h-dvh bg-gray-50">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b">
        <div className="mx-auto max-w-md px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Billing</h1>
          <span className="text-sm text-gray-600">Date</span>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-md px-4 pb-40 pt-4">
        {/* Date */}
        <label className="block text-sm font-medium text-gray-700 mb-1">Bill Date</label>
        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
          className="w-full rounded-2xl border border-gray-300 bg-white p-3 text-base outline-none focus:ring-2 focus:ring-black"
        />

        {/* Item form */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Product name</label>
            <input
              value={name}
              onChange={e=>setName(e.target.value)}
              placeholder="Paracetamol 500mg"
              className="w-full rounded-2xl border border-gray-300 bg-white p-3 text-base outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
            <input
              type="number" inputMode="decimal" min="0" step="0.01"
              value={price}
              onChange={e=>setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-2xl border border-gray-300 bg-white p-3 text-base outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Discount (₹)</label>
            <input
              type="number" inputMode="decimal" min="0" step="0.01"
              value={discount}
              onChange={e=>setDiscount(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-2xl border border-gray-300 bg-white p-3 text-base outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button
            onClick={addItem}
            className="col-span-2 mt-1 w-full rounded-2xl bg-black px-4 py-3 text-white text-base font-semibold active:scale-[.99]"
          >
            + Add item
          </button>
        </div>

        {/* Items list */}
        <section className="mt-6">
          <h2 className="text-base font-semibold mb-2">Items</h2>
          {items.length === 0 ? (
            <p className="text-sm text-gray-500">No items yet. Add your first product.</p>
          ) : (
            <ul className="space-y-2">
              {items.map(item => (
                <li key={item.id} className="rounded-2xl border bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0">
                      <p className="font-medium truncate">{item.name}</p>
                      <p className="text-sm text-gray-600">
                        ₹{item.price.toFixed(2)} {item.discount ? ` • -₹${item.discount.toFixed(2)}` : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="shrink-0 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-gray-50 active:scale-95"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {/* Bottom total bar */}
      <footer className="fixed inset-x-0 bottom-0 z-10 border-t bg-white">
        <div className="mx-auto max-w-md px-4 py-3 space-y-2">
          <div className="flex justify-between text-sm text-gray-700">
            <span>Subtotal</span><span>₹{subTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-700">
            <span>Discount</span><span>-₹{totalDiscount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span><span>₹{grandTotal.toFixed(2)}</span>
          </div>

          <button
            onClick={()=>alert(`Saved bill for ${date} • ₹${grandTotal.toFixed(2)}`)}
            className="w-full rounded-2xl bg-black px-4 py-3 text-white text-base font-semibold active:scale-[.99]"
          >
            Save Bill
          </button>
        </div>
      </footer>
    </div>

  );
}
