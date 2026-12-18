'use client';

import { useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listMyBookings } from '../../lib/api/bookingsApi';
import { useAuth } from '../../lib/auth/useAuth';
import { formatCurrency } from '../../lib/format/currency';
import { selectDeliverableBookings } from '../../lib/order/deliverableBookings';
import { useFoodOrderSubmission } from '../../lib/order/useFoodOrderSubmission';
import { CartLineItem } from './CartLineItem';
import { FoodOrderFulfilmentOptions } from './FoodOrderFulfilmentOptions';
import { FoodOrderReviewNotes } from './FoodOrderReviewNotes';
import { FoodOrderSubmitButton } from './FoodOrderSubmitButton';

const BOOKING_PAGE_SIZE = 20;

/**
 * The cart review and submission step. It composes the cart state with the fulfilment
 * choice, loads the customer's own bookings for delivery, and hands the intent to the
 * submission hook, which owns the idempotency key and the in-flight lock. Only the
 * backend's created order is passed up — the client never invents a confirmation.
 */
export const FoodOrderReview = ({ cart, onOrderCreated, onRequireAuth }) => {
  const { status } = useAuth();
  const isAuthenticated = status === 'authenticated';
  const [method, setMethod] = useState('COUNTER_COLLECTION');
  const [bookingId, setBookingId] = useState(null);
  const { submit, isSubmitting, errorMessage } = useFoodOrderSubmission();

  const bookingsResource = useApiResource(
    () => (isAuthenticated ? listMyBookings({ pageSize: BOOKING_PAGE_SIZE }) : Promise.resolve(null)),
    [isAuthenticated],
  );
  const deliverableBookings = selectDeliverableBookings(bookingsResource.data?.data);

  const needsBooking = method === 'STATION_DELIVERY' && !bookingId;
  const canSubmit = cart.items.length > 0 && !needsBooking;

  const handleMethodChange = (nextMethod) => {
    setMethod(nextMethod);
    if (nextMethod === 'COUNTER_COLLECTION') setBookingId(null);
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      onRequireAuth?.();
      return;
    }
    const order = await submit({
      items: cart.items.map(({ productId, quantity }) => ({ productId, quantity })),
      fulfilmentMethod: method,
      bookingId: method === 'STATION_DELIVERY' ? bookingId : undefined,
    });
    if (order) onOrderCreated(order);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        {cart.items.map((item) => (
          <CartLineItem
            key={item.productId}
            item={item}
            onChangeQuantity={cart.changeQuantity}
            onRemove={cart.removeItem}
          />
        ))}
      </div>

      <FoodOrderReviewNotes
        subtotal={formatCurrency(cart.subtotalMinor, cart.currency ?? 'ZAR')}
        isAuthenticated={isAuthenticated}
        isDelivery={method === 'STATION_DELIVERY'}
        deliveryAvailable={deliverableBookings.length > 0}
        errorMessage={errorMessage}
      />

      <FoodOrderFulfilmentOptions
        method={method}
        onMethodChange={handleMethodChange}
        bookings={deliverableBookings}
        selectedBookingId={bookingId}
        onBookingChange={setBookingId}
      />

      <FoodOrderSubmitButton
        isSubmitting={isSubmitting}
        isAuthenticated={isAuthenticated}
        needsBooking={needsBooking}
        canSubmit={canSubmit}
        onAction={handleSubmit}
      />
    </div>
  );
};
