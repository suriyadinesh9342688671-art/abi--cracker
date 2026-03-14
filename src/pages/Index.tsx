import { useState, useMemo } from "react";
import Header from "@/components/Header";
import CategoryNav from "@/components/CategoryNav";
import ProductTable from "@/components/ProductTable";
import OrderSummary from "@/components/OrderSummary";
import OrderForm from "@/components/OrderForm";
import { useProductCatalog } from "@/context/ProductCatalogContext";

const Index = () => {
  const { categories } = useProductCatalog();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [showOrderForm, setShowOrderForm] = useState(false);

  const handleQuantityChange = (productId: string, qty: number) => {
    setQuantities((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[productId];
      } else {
        next[productId] = qty;
      }
      return next;
    });
  };

  const { totalItems, netTotal, totalMrp } = useMemo(() => {
    const allProducts = categories.flatMap((c) => c.products);
    let items = 0, net = 0, mrp = 0;
    for (const p of allProducts) {
      const qty = quantities[p.id] || 0;
      if (qty > 0) {
        items += qty;
        net += qty * p.price;
        mrp += qty * p.mrp;
      }
    }
    return { totalItems: items, netTotal: net, totalMrp: mrp };
  }, [quantities]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header totalAmount={netTotal} totalItems={totalItems} />
      <CategoryNav categories={categories} />
      <ProductTable
        categories={categories}
        quantities={quantities}
        onQuantityChange={handleQuantityChange}
      />
      <OrderSummary
        totalItems={totalItems}
        netTotal={netTotal}
        totalMrp={totalMrp}
        onReviewOrder={() => setShowOrderForm(true)}
      />
      {showOrderForm && (
        <OrderForm
          categories={categories}
          quantities={quantities}
          onClose={() => setShowOrderForm(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-header-bg text-header-foreground text-center py-6 px-4 mt-8">
        <p className="text-sm font-semibold">🎆 Abi Crackers</p>
        <p className="text-xs text-muted-foreground mt-1">Direct from Sivakasi • Quality Guaranteed</p>
        <p className="text-xs text-muted-foreground mt-1">
          📞 +91 9342688671 • ✉️ suriyadinesh9342688671@gmail.com
        </p>
        <p className="text-[10px] text-muted-foreground mt-3">© 2026 Abi Crackers. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
