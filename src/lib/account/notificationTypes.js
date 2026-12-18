/**
 * A short category for a documented notification type. It is derived from the backend's own
 * enum (`TOURNAMENT_*` / `TEAM_*`) rather than a hand-written catalogue, so an unfamiliar or
 * future type degrades to a neutral label instead of inventing a type that does not exist.
 */
export const describeNotificationCategory = (type) => {
  if (typeof type !== 'string') return 'Notification';
  if (type.startsWith('TOURNAMENT_')) return 'Tournament';
  if (type.startsWith('TEAM_')) return 'Team';
  return 'Notification';
};
