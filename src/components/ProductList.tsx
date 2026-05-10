import { products } from "../data/product";
import { useCart } from "../hooks/useCart";

export default function ProductList() {
  const { addToCart, items, loading } = useCart();

  const getQuantityInCart = (productId: number) =>
    items.find((i) => i.product.id === productId)?.quantity ?? 0;

  return (
    <div className="flex-1 p-8">
      <div className="mb-8">
        <p className="text-xs text-violet-400 uppercase tracking-widest font-mono mb-1">our collection</p>
        <h2 className="text-2xl font-semibold tracking-tight text-stone-800">Products</h2>
        <div className="w-10 h-1 bg-violet-400 rounded-full mt-2"></div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product) => {
          const qty = getQuantityInCart(product.id);
          return (
            <div
              key={product.id}
              className="bg-white border border-violet-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-violet-300 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4 text-center bg-violet-50 rounded-xl py-3">{product.image}</div>
              <p className="text-xs text-violet-400 font-medium mb-1 uppercase tracking-wide">{product.category}</p>
              <p className="text-base font-semibold text-stone-800 mb-1 leading-tight">{product.name}</p>
              <p className="text-sm text-indigo-500 font-medium mb-4">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              {qty > 0 ? (
                <div className="flex items-center justify-between bg-violet-50 border border-violet-200 rounded-xl px-3 py-2">
                  <span className="text-xs text-violet-500 font-medium">{qty} in cart ✓</span>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={loading}
                    className="text-xs bg-violet-600 text-white px-3 py-1 rounded-lg disabled:opacity-50 cursor-pointer hover:bg-violet-700 transition-colors"
                  >
                    + add
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(product)}
                  disabled={loading}
                  className="w-full text-sm bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-2 rounded-xl disabled:opacity-50 cursor-pointer hover:from-violet-700 hover:to-indigo-700 transition-all font-medium shadow-sm"
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}