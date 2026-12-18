const labelFor = (labels, value) => {
  if (!value) return 'Unknown';
  return labels[String(value).toUpperCase()] ?? String(value);
};

const TOURNAMENT_STATUS_LABELS = {
  DRAFT: 'Draft',
  PUBLISHED: 'Published',
  REGISTRATION_OPEN: 'Registration open',
  REGISTRATION_CLOSED: 'Registration closed',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const TOURNAMENT_TYPE_LABELS = {
  INDIVIDUAL: 'Individual',
  TEAM: 'Team',
};

// The entry's own lifecycle is set by the venue, while payment settlement is written only
// by verified payment processing. They are independent backend states, so they are always
// labelled and displayed separately.
const REGISTRATION_STATUS_LABELS = {
  PENDING_PAYMENT: 'Awaiting payment',
  CONFIRMED: 'Confirmed',
  CANCELLED: 'Cancelled',
  REJECTED: 'Rejected',
  EXPIRED: 'Expired',
};

export const describeTournamentStatus = (status) => labelFor(TOURNAMENT_STATUS_LABELS, status);

export const describeTournamentType = (type) => labelFor(TOURNAMENT_TYPE_LABELS, type);

export const describeRegistrationStatus = (status) =>
  labelFor(REGISTRATION_STATUS_LABELS, status);
