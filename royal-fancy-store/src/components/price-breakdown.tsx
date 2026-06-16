import { CartItem } from "@/lib/types";
import { calculateTotals, formatCurrency } from "@/lib/utils";

export function PriceBreakdown({ items, couponCode }: { items: CartItem[]; couponCode?: string }) {
  const totals = calculateTotals(items, couponCode);
  return (
    <div className="panel p-5">
      <h2 className="text-lg font-black">Price Breakdown</h2>
      <div className="mt-4 grid gap-3 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(totals.subtotal)}</span>
        </div>
        <div className="flex justify-between text-leaf">
          <span>Coupon Discount</span>
          <span>-{formatCurrency(totals.discount)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery Fee</span>
          <span>{totals.deliveryFee === 0 ? "Free" : formatCurrency(totals.deliveryFee)}</span>
        </div>
        <div className="border-t border-slate-200 pt-3 text-base font-black dark:border-slate-800">
          <div className="flex justify-between">
            <span>Total Amount</span>
            <span>{formatCurrency(totals.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
