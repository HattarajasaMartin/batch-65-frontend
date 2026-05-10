import { useCart } from "../hooks/useCart";

export default function CartSidebar() {
  const { items, updateQuantity, removeItem, loading, totalItems, totalPrice } = useCart();

  return (
    <div className="w-80 min-h-screen bg-gradient-to-b from-violet-50 to-indigo-50 border-l border-violet-100 flex flex-col">
      {/* Header */}
      <div className="px-6 py-8 border-b border-violet-100">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-stone-800">🛒 Cart</h2>
          {totalItems > 0 && (
            <span className="text-xs bg-violet-600 text-white px-2 py-0.5 rounded-full font-medium">
              {totalItems}
            </span>
          )}
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-12 gap-3">
            <div className="w-14 h-14 bg-violet-100 rounded-full flex items-center justify-center text-2xl">🛒</div>
            <p className="text-sm text-stone-400 text-center">your cart is empty</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.product.id} className="flex gap-3 bg-white border border-violet-100 rounded-2xl p-3 shadow-sm">
                <div className="text-2xl bg-violet-50 rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0">
                  {item.product.image}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-700 truncate">{item.product.name}</p>
                  <p className="text-xs text-indigo-500 font-medium mb-2">
                    Rp {item.product.price.toLocaleString("id-ID")}
                  </p>

                  {/* Quantity control */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      disabled={loading || item.quantity <= 1}
                      className="w-6 h-6 rounded-lg border border-violet-200 text-violet-500 text-sm flex items-center justify-center hover:border-violet-400 hover:bg-violet-50 disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium text-stone-700 w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      disabled={loading}
                      className="w-6 h-6 rounded-lg border border-violet-200 text-violet-500 text-sm flex items-center justify-center hover:border-violet-400 hover:bg-violet-50 disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      disabled={loading}
                      className="ml-auto text-xs text-red-300 hover:text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="px-6 py-6 border-t border-violet-100 bg-white">
          {loading && (
            <p className="text-xs text-violet-400 text-center mb-3">updating...</p>
          )}
          <div className="flex justify-between items-baseline mb-4">
            <span className="text-sm text-stone-500">Total</span>
            <span className="text-lg font-bold text-stone-800">
              Rp {totalPrice.toLocaleString("id-ID")}
            </span>
          </div>
          <button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm py-3 rounded-xl hover:from-violet-700 hover:to-indigo-700 transition-all cursor-pointer font-medium shadow-sm">
            Checkout →
          </button>
        </div>
      )}
    </div>
  );
}