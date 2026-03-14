interface OrderSummaryProps {
  totalItems: number;
  netTotal: number;
  totalMrp: number;
  onReviewOrder: () => void;
}

const OrderSummary = ({ totalItems, netTotal, totalMrp, onReviewOrder }: OrderSummaryProps) => {
  const savings = totalMrp - netTotal;

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-header-bg text-header-foreground border-t-2 border-festive-gold shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
      <div className="max-w-5xl mx-auto px-3 py-2.5 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <span className="font-medium">{totalItems} items</span>
            <span className="text-festive-green font-semibold">Save ₹{savings.toLocaleString("en-IN")}</span>
          </div>
          <div className="text-lg sm:text-xl font-bold tabular-nums">
            ₹{netTotal.toLocaleString("en-IN")}
          </div>
        </div>
        <button
          onClick={onReviewOrder}
          className="bg-festive-green hover:bg-festive-green/90 text-primary-foreground font-bold px-5 py-2.5 rounded-lg text-sm transition-colors shrink-0"
        >
          Review Order →
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
