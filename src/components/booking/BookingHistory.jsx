'use client';

import { useMemo, useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listMyBookings } from '../../lib/api/bookingsApi';
import { listStations } from '../../lib/api/stationsApi';
import { ApiError } from '../../lib/api/ApiError';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { BookingHistoryCard } from './BookingHistoryCard';
import { BookingHistoryPagination } from './BookingHistoryPagination';
import { BookingHistorySignInPrompt } from './BookingHistorySignInPrompt';

const PAGE_SIZE = 10;

/**
 * Customer booking history from the documented paginated endpoint. The list is
 * server-paginated, so paging issues a fresh request, and station names are resolved
 * from the public catalogue by stationId rather than being stored on the booking.
 */
export const BookingHistory = ({ onRequireAuth }) => {
  const [page, setPage] = useState(1);
  const bookingsResource = useApiResource(
    () => listMyBookings({ page, pageSize: PAGE_SIZE }),
    [page],
  );
  const stationsResource = useApiResource(() => listStations(), []);

  const stationNames = useMemo(() => {
    const names = new Map();
    for (const station of stationsResource.data ?? []) names.set(station.id, station.name);
    return names;
  }, [stationsResource.data]);

  if (bookingsResource.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading your bookings" />;
  }

  if (bookingsResource.status === 'error') {
    const isUnauthenticated =
      bookingsResource.error instanceof ApiError && bookingsResource.error.code === 'UNAUTHENTICATED';

    if (isUnauthenticated) {
      return <BookingHistorySignInPrompt onRequireAuth={onRequireAuth} />;
    }

    return (
      <SectionStateMessage
        tone="error"
        title="Bookings unavailable"
        message="We could not load your booking history right now. Please try again."
        onRetry={bookingsResource.reload}
      />
    );
  }

  const bookings = bookingsResource.data?.data ?? [];
  const meta = bookingsResource.data?.meta ?? {};

  if (bookings.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No bookings yet"
        message="Once you book a station it will appear here with its booking and payment status."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {bookings.map((booking) => (
          <BookingHistoryCard
            key={booking.id}
            booking={booking}
            stationName={stationNames.get(booking.stationId)}
          />
        ))}
      </div>

      {(meta.totalPages ?? 1) > 1 && (
        <BookingHistoryPagination
          page={meta.page ?? page}
          totalPages={meta.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};
