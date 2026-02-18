import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useCart } from '../cart/CartContext';
import { CheckCircle } from 'lucide-react';
import type { OrderSummary } from '../cart/cartTypes';

export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [orderSummary, setOrderSummary] = useState<OrderSummary | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('orderSummary');
    if (!stored) {
      navigate({ to: '/cart' });
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      setOrderSummary({
        ...parsed,
        items: parsed.items.map((item: any) => ({
          ...item,
          id: BigInt(item.id),
          price: BigInt(item.price),
        })),
      });
      clearCart();
      sessionStorage.removeItem('orderSummary');
    } catch (error) {
      console.error('Error parsing order summary:', error);
      navigate({ to: '/cart' });
    }
  }, [navigate, clearCart]);

  if (!orderSummary) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <CheckCircle className="mx-auto mb-4 h-16 w-16 text-primary" />
            <h1 className="mb-2 text-3xl font-bold text-foreground">
              Order Confirmed!
            </h1>
            <p className="text-lg text-muted-foreground">
              Thank you for your order. We'll send a confirmation email shortly.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Shipping Information
              </h2>
              <div className="space-y-2 text-sm">
                <p className="text-foreground">
                  <span className="font-medium">Name:</span>{' '}
                  {orderSummary.customerInfo.name}
                </p>
                <p className="text-foreground">
                  <span className="font-medium">Email:</span>{' '}
                  {orderSummary.customerInfo.email}
                </p>
                <p className="text-foreground">
                  <span className="font-medium">Address:</span>{' '}
                  {orderSummary.customerInfo.address}
                </p>
                <p className="text-foreground">
                  <span className="font-medium">City:</span>{' '}
                  {orderSummary.customerInfo.city},{' '}
                  {orderSummary.customerInfo.zipCode}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Order Items
              </h2>
              <div className="space-y-3">
                {orderSummary.items.map((item) => (
                  <div
                    key={item.id.toString()}
                    className="flex items-center gap-4 border-b border-border pb-3 last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-foreground">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between border-t border-border pt-4 text-lg font-bold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">
                  ${orderSummary.subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link
              to="/catalog"
              className="block w-full rounded-full bg-primary px-8 py-4 text-center text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
