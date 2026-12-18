import { describeFoodOrderStatus } from '../../../lib/order/foodOrderStatus';
import { describeFulfilmentMethod } from '../../../lib/order/foodOrderStatus';

const ORDER_STATUS_FILTERS = ['', 'PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
const FULFILMENT_FILTERS = ['', 'COUNTER_COLLECTION', 'STATION_DELIVERY'];

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';
const SELECT_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';

/** Status and fulfilment filters for the order queue. Both are server-side query parameters. */
export const StaffOrderFilters = ({ status, fulfilmentMethod, onChange }) => (
  <div className="flex flex-wrap items-end gap-3">
    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Order status</span>
      <select
        value={status}
        onChange={(event) => onChange({ status: event.target.value })}
        className={SELECT_CLASSNAME}
      >
        {ORDER_STATUS_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeFoodOrderStatus(value) : 'All statuses'}
          </option>
        ))}
      </select>
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Fulfilment</span>
      <select
        value={fulfilmentMethod}
        onChange={(event) => onChange({ fulfilmentMethod: event.target.value })}
        className={SELECT_CLASSNAME}
      >
        {FULFILMENT_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeFulfilmentMethod(value) : 'All methods'}
          </option>
        ))}
      </select>
    </label>
  </div>
);
