/**
 * What the customer can do when a tournament is not currently taking entries. Each notice
 * states only what the backend state means, and never invents a date, a policy or a promise.
 */
export const ENTRY_NOTICES = {
  'not-open-yet': {
    title: 'Registration has not opened',
    message: 'The venue has published this tournament but has not opened entries yet.',
  },
  closed: {
    title: 'Registration is closed',
    message: 'Entries for this tournament have closed. The venue manages the schedule.',
  },
  full: {
    title: 'Every place is taken',
    message: 'This tournament has no places remaining. The venue decides whether more open up.',
  },
  'in-progress': {
    title: 'This tournament is under way',
    message: 'Entries are closed because the tournament is being played.',
  },
  completed: {
    title: 'This tournament has finished',
    message: 'Final standings, where the venue recorded them, are shown below.',
  },
  cancelled: {
    title: 'This tournament was cancelled',
    message: 'The venue cancelled this tournament, so it is no longer accepting entries.',
  },
  unavailable: {
    title: 'Entries unavailable',
    message: 'This tournament is not open for entries at the moment.',
  },
};
