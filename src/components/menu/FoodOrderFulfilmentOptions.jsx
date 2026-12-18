'use client';

import { MonitorCheck, Store } from 'lucide-react';

const OPTION_BASE_CLASSNAME =
  'flex items-start gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer';

const optionClassName = (isSelected) =>
  isSelected
    ? `${OPTION_BASE_CLASSNAME} bg-[#E10600]/15 border-[#E10600]`
    : `${OPTION_BASE_CLASSNAME} bg-black border-white/10 hover:border-white/30`;

/**
 * Fulfilment choice. Counter collection is always available. Station delivery is only
 * offered when the signed-in customer has a booking that could receive it; the chosen
 * booking is sent to the backend, which remains the authority — a refusal comes back as
 * FOOD_ORDER_BOOKING_NOT_DELIVERABLE and is shown to the customer.
 */
export const FoodOrderFulfilmentOptions = ({
  method,
  onMethodChange,
  bookings,
  selectedBookingId,
  onBookingChange,
}) => {
  const options = [
    {
      value: 'COUNTER_COLLECTION',
      label: 'Counter collection',
      description: 'Pick your order up at the café counter.',
      icon: Store,
    },
    ...(bookings.length > 0
      ? [
          {
            value: 'STATION_DELIVERY',
            label: 'Station delivery',
            description: 'Delivered to the station on your booking.',
            icon: MonitorCheck,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = method === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onMethodChange(option.value)}
              className={optionClassName(isSelected)}
            >
              <Icon
                className={`w-4 h-4 mt-0.5 shrink-0 ${isSelected ? 'text-[#E10600]' : 'text-gray-400'}`}
              />
              <span>
                <span className="block font-heading font-extrabold text-xs text-white uppercase">
                  {option.label}
                </span>
                <span className="block text-[10px] text-gray-400 leading-relaxed">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {method === 'STATION_DELIVERY' && (
        <div>
          <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
            DELIVER TO WHICH BOOKING? *
          </label>
          <select
            value={selectedBookingId ?? ''}
            onChange={(event) => onBookingChange(event.target.value || null)}
            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-[#E10600] focus:outline-none"
          >
            <option value="">Select a booking</option>
            {bookings.map((booking) => (
              <option key={booking.id} value={booking.id}>
                {booking.reference}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};
