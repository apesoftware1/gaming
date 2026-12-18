import { SectionStateMessage } from '../ui/SectionStateMessage';

/**
 * Returns the station-list loading/error/empty fallback to render, or null when the list
 * is usable. Keeps the booking form free of the state-branching boilerplate.
 */
export const renderStationsState = ({ status, count, onRetry }) => {
  if (status === 'loading') return <SectionStateMessage tone="loading" title="Loading stations" />;
  if (status === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title="Stations unavailable"
        message="We could not load the station list right now. Please try again in a moment."
        onRetry={onRetry}
      />
    );
  }
  if (count === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No stations published"
        message="No gaming stations are available to book at the moment."
      />
    );
  }
  return null;
};
