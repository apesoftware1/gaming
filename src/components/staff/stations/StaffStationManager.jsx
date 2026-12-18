'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listStaffStations } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StationForm } from './StationForm';
import { StaffStationRow } from './StaffStationRow';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * Station management: a live list plus a create/edit form. `formTarget` is `undefined` when the
 * form is closed, `null` when creating and a station when editing. Every write is followed by a
 * backend re-read, so the list always reflects what the venue actually has.
 */
export const StaffStationManager = () => {
  const stations = useApiResource(() => listStaffStations(), []);
  const [formTarget, setFormTarget] = useState(undefined);

  const rows = Array.isArray(stations.data?.data) ? stations.data.data : [];
  const unauthenticated = stations.status === 'error' && isUnauthenticatedError(stations.error);

  const handleSaved = () => {
    setFormTarget(undefined);
    stations.reload();
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setFormTarget(null)}
          className={`${PRIMARY_BUTTON_CLASSNAME} flex items-center gap-2`}
        >
          <Plus className="h-3.5 w-3.5" />
          New station
        </button>
      </div>

      {formTarget !== undefined && (
        <StationForm
          station={formTarget}
          onSaved={handleSaved}
          onCancel={() => setFormTarget(undefined)}
        />
      )}

      {stations.status === 'loading' && <SectionStateMessage tone="loading" title="Loading stations" />}

      {stations.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Stations unavailable'}
          message={describeStaffError(stations.error, 'The station list could not be loaded.')}
          onRetry={unauthenticated ? undefined : stations.reload}
        />
      )}

      {stations.status === 'success' && rows.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No stations configured"
          message="The venue reports no stations. Create one to add it to the catalogue."
        />
      )}

      {stations.status === 'success' && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((station) => (
            <StaffStationRow
              key={station.id}
              station={station}
              onEdit={setFormTarget}
              onChanged={stations.reload}
            />
          ))}
        </div>
      )}
    </div>
  );
};
