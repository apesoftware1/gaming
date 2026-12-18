'use client';

import { useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listMyFoodOrders } from '../../lib/api/foodOrdersApi';
import { ApiError } from '../../lib/api/ApiError';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { OrderHistoryCard } from './OrderHistoryCard';
import { OrderHistoryPagination } from './OrderHistoryPagination';
import { OrderHistorySignInPrompt } from './OrderHistorySignInPrompt';

const PAGE_SIZE = 10;

/**
 * Customer café order history from the documented paginated endpoint. The list is
 * server-paginated, so paging issues a fresh request, and each card renders only backend
 * values. An anonymous visitor gets a sign-in prompt rather than an empty list.
 */
export const OrderHistory = ({ onRequireAuth }) => {
  const [page, setPage] = useState(1);
  const ordersResource = useApiResource(
    () => listMyFoodOrders({ page, pageSize: PAGE_SIZE }),
    [page],
  );

  if (ordersResource.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading your orders" />;
  }

  if (ordersResource.status === 'error') {
    const isUnauthenticated =
      ordersResource.error instanceof ApiError && ordersResource.error.code === 'UNAUTHENTICATED';

    if (isUnauthenticated) {
      return <OrderHistorySignInPrompt onRequireAuth={onRequireAuth} />;
    }

    return (
      <SectionStateMessage
        tone="error"
        title="Orders unavailable"
        message="We could not load your order history right now. Please try again."
        onRetry={ordersResource.reload}
      />
    );
  }

  const orders = ordersResource.data?.data ?? [];
  const meta = ordersResource.data?.meta ?? {};

  if (orders.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No orders yet"
        message="Once you order from the café menu it will appear here with its order and payment status."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {orders.map((order) => (
          <OrderHistoryCard key={order.id} order={order} />
        ))}
      </div>

      {(meta.totalPages ?? 1) > 1 && (
        <OrderHistoryPagination
          page={meta.page ?? page}
          totalPages={meta.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};
