export default function OrderSummary({
  subtotal,
  deliveryFee,
  tax,
  total,
  promoDiscount = 0,
}) {
  return (
    <div className="card p-5 space-y-3">
      <h3 className="font-bold text-gray-900 mb-1">Order Summary</h3>
      <div className="flex justify-between text-sm text-gray-600">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-sm text-gray-600">
        <span>Delivery Fee</span>
        <span>${deliveryFee.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-sm text-gray-600">
        <span>Taxes</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      {promoDiscount > 0 && (
        <div className="flex justify-between text-sm text-green-600 font-medium">
          <span>Promo Discount</span>
          <span>-${promoDiscount.toFixed(2)}</span>
        </div>
      )}
      <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between font-bold text-gray-900">
        <span>Total</span>
        <span>${(total - promoDiscount).toFixed(2)}</span>
      </div>
    </div>
  );
}
