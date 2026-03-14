import { useState } from "react";
import { X } from "lucide-react";
import { Category, Product } from "@/data/products";

interface OrderFormProps {
  categories: Category[];
  quantities: Record<string, number>;
  onClose: () => void;
}

const OrderForm = ({ categories, quantities, onClose }: OrderFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // Build order items
  const allProducts: Product[] = categories.flatMap((c) => c.products);
  const orderItems = allProducts
    .filter((p) => (quantities[p.id] || 0) > 0)
    .map((p) => ({
      ...p,
      qty: quantities[p.id],
      total: quantities[p.id] * p.price,
      mrpTotal: quantities[p.id] * p.mrp,
    }));

  const netTotal = orderItems.reduce((sum, i) => sum + i.total, 0);
  const mrpTotal = orderItems.reduce((sum, i) => sum + i.mrpTotal, 0);

  const sendWhatsApp = () => {
    let msg = `🎆 *ABI CRACKERS - ORDER*\n`;
    msg += `━━━━━━━━━━━━━━━━━━\n`;
    if (name) msg += `👤 *Name:* ${name}\n`;
    if (phone) msg += `📞 *Phone:* ${phone}\n`;
    if (address) msg += `📍 *Address:* ${address}\n`;
    msg += `━━━━━━━━━━━━━━━━━━\n\n`;

    orderItems.forEach((item, i) => {
      msg += `${i + 1}. ${item.name}\n`;
      msg += `   ${item.content} × ${item.qty} = ₹${item.total.toLocaleString("en-IN")}\n\n`;
    });

    msg += `━━━━━━━━━━━━━━━━━━\n`;
    msg += `💰 *Total: ₹${netTotal.toLocaleString("en-IN")}*\n`;
    msg += `🎉 *You Save: ₹${(mrpTotal - netTotal).toLocaleString("en-IN")}*\n`;
    msg += `━━━━━━━━━━━━━━━━━━`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/919342688671?text=${encoded}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 bg-foreground/60 flex items-end sm:items-center justify-center">
      <div className="bg-card w-full sm:max-w-lg sm:rounded-xl rounded-t-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-header-bg text-header-foreground px-4 py-3 flex items-center justify-between rounded-t-xl">
          <h3 className="font-bold text-base">📋 Order Review</h3>
          <button onClick={onClose} className="p-1 hover:bg-header-foreground/10 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="px-4 py-3 space-y-1.5">
          {orderItems.map((item, i) => (
            <div key={item.id} className="flex justify-between text-sm py-1 border-b border-border">
              <div className="flex-1 min-w-0">
                <span className="text-muted-foreground mr-1.5">{i + 1}.</span>
                <span className="font-medium">{item.name}</span>
                <span className="text-muted-foreground ml-1">×{item.qty}</span>
              </div>
              <span className="font-semibold tabular-nums ml-2">₹{item.total.toLocaleString("en-IN")}</span>
            </div>
          ))}

          <div className="pt-2 border-t-2 border-festive-gold space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">MRP Total</span>
              <span className="line-through tabular-nums">₹{mrpTotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-sm text-festive-green font-semibold">
              <span>You Save</span>
              <span className="tabular-nums">₹{(mrpTotal - netTotal).toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary tabular-nums">₹{netTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="px-4 py-3 space-y-2.5 border-t border-border">
          <h4 className="font-semibold text-sm">Your Details (Optional)</h4>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            maxLength={100}
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^0-9+]/g, ""))}
            placeholder="Your Phone Number"
            className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            maxLength={15}
          />
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Delivery Address"
            className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:outline-none resize-none"
            rows={2}
            maxLength={300}
          />
        </div>

        {/* Submit */}
        <div className="px-4 py-4 border-t border-border">
          <button
            onClick={sendWhatsApp}
            className="w-full bg-festive-green hover:bg-festive-green/90 text-primary-foreground font-bold py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
          >
            📱 Send Order via WhatsApp
          </button>
          <p className="text-[10px] text-muted-foreground text-center mt-2">
            Order will be sent to Abi Crackers on WhatsApp (+91 9342688671)
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
