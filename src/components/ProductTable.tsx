import { Category } from "@/data/products";

interface ProductTableProps {
  categories: Category[];
  quantities: Record<string, number>;
  onQuantityChange: (productId: string, qty: number) => void;
}

const ProductTable = ({ categories, quantities, onQuantityChange }: ProductTableProps) => {
  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-4 py-4 space-y-6">
      {categories.map((cat) => (
        <div key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-28">
          <h2 className="text-base sm:text-lg font-bold text-primary mb-2 px-1 sticky top-[0px] bg-background py-2 z-10 border-b border-border">
            {cat.name}
          </h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="bg-table-header text-header-foreground">
                  <th className="text-left py-2 px-2 sm:px-3 font-semibold">Product</th>
                  <th className="text-center py-2 px-1 sm:px-2 font-semibold hidden sm:table-cell">Content</th>
                  <th className="text-right py-2 px-1 sm:px-2 font-semibold">MRP</th>
                  <th className="text-right py-2 px-1 sm:px-2 font-semibold text-festive-gold">Price</th>
                  <th className="text-center py-2 px-1 sm:px-2 font-semibold">Qty</th>
                  <th className="text-right py-2 px-2 sm:px-3 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {cat.products.map((product, idx) => {
                  const qty = quantities[product.id] || 0;
                  const rowTotal = qty * product.price;
                  return (
                    <tr
                      key={product.id}
                      className={`border-t border-border transition-colors ${
                        idx % 2 === 0 ? "bg-card" : "bg-table-stripe"
                      } ${qty > 0 ? "ring-1 ring-inset ring-festive-gold/30" : ""}`}
                    >
                      <td className="py-2 px-2 sm:px-3 font-medium">
                        {product.name}
                        <span className="sm:hidden block text-muted-foreground text-[10px]">{product.content}</span>
                      </td>
                      <td className="text-center py-2 px-1 sm:px-2 text-muted-foreground hidden sm:table-cell">
                        {product.content}
                      </td>
                      <td className="text-right py-2 px-1 sm:px-2 text-muted-foreground line-through tabular-nums">
                        ₹{product.mrp}
                      </td>
                      <td className={`text-right py-2 px-1 sm:px-2 font-bold tabular-nums ${qty > 0 ? "text-primary" : "text-festive-green"}`}>
                        ₹{product.price}
                      </td>
                      <td className="text-center py-2 px-1 sm:px-2">
                        <input
                          type="number"
                          min={0}
                          max={999}
                          value={qty || ""}
                          onChange={(e) => onQuantityChange(product.id, Math.max(0, parseInt(e.target.value) || 0))}
                          className="w-12 h-9 text-center rounded border border-input bg-background text-foreground text-sm font-semibold tabular-nums focus:ring-2 focus:ring-ring focus:outline-none"
                          placeholder="0"
                        />
                      </td>
                      <td className={`text-right py-2 px-2 sm:px-3 font-bold tabular-nums ${qty > 0 ? "text-primary" : "text-muted-foreground"}`}>
                        {qty > 0 ? `₹${rowTotal.toLocaleString("en-IN")}` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductTable;
