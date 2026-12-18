/**
 * A registration's display name, taken only from fields the backend returns — a team entry
 * carries the team's name, an individual entry the participant's. Nothing is composed or
 * invented; the reference and then the id are used purely as last-resort identifiers.
 */
export const registrationEntryName = (registration) =>
  registration?.teamName ??
  registration?.participantName ??
  registration?.reference ??
  registration?.id;
