/**
 * Presentation helpers for team administration. The team `reference` is PROVISIONAL and
 * display-only, so `id` is always the identifier used for requests. Values are shown as the
 * backend reports them; only the visible label is human-facing.
 */
export const TEAM_STATUSES = ['ACTIVE', 'DISBANDED'];
export const TEAM_STATUS_FILTERS = ['', ...TEAM_STATUSES];
const STATUS_LABELS = { ACTIVE: 'Active', DISBANDED: 'Disbanded' };

const up = (value) => String(value ?? '').toUpperCase();

export const describeTeamStatus = (value) =>
  STATUS_LABELS[up(value)] ?? (value ? up(value) : 'Unknown');

export const memberDisplayName = (member) =>
  member?.displayName?.trim() || member?.gamingUsername || 'Member';

export const isCaptain = (member) => up(member?.role) === 'CAPTAIN';

export const isTeamActive = (team) => up(team?.status) === 'ACTIVE';

export const teamMembers = (team) => (Array.isArray(team?.members) ? team.members : []);
