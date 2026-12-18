const OPTIONAL_FIELDS = ['phone', 'dateOfBirth', 'gamingUsername'];

const DISPLAY_NAME_MIN = 2;
const DISPLAY_NAME_MAX = 120;
const USERNAME_MIN = 3;
const USERNAME_MAX = 60;
const PHONE_MAX = 32;

/** Seeds the editable form from the backend profile; an absent optional becomes an empty input. */
export const toProfileForm = (profile) => ({
  displayName: profile.displayName ?? '',
  phone: profile.phone ?? '',
  dateOfBirth: profile.dateOfBirth ?? '',
  gamingUsername: profile.gamingUsername ?? '',
});

/** Mirrors the documented constraints so an obvious mistake never reaches the backend. */
export const validateProfileForm = (form) => {
  const errors = {};
  const displayName = form.displayName.trim();
  if (displayName.length < DISPLAY_NAME_MIN || displayName.length > DISPLAY_NAME_MAX) {
    errors.displayName = [`Display name must be ${DISPLAY_NAME_MIN}–${DISPLAY_NAME_MAX} characters.`];
  }

  if (form.phone.trim().length > PHONE_MAX) {
    errors.phone = [`Phone must be ${PHONE_MAX} characters or fewer.`];
  }

  const gamingUsername = form.gamingUsername.trim();
  const usernameOutOfRange =
    gamingUsername !== '' &&
    (gamingUsername.length < USERNAME_MIN || gamingUsername.length > USERNAME_MAX);
  if (usernameOutOfRange) {
    errors.gamingUsername = [
      `Gaming username must be ${USERNAME_MIN}–${USERNAME_MAX} characters.`,
    ];
  }

  return errors;
};

/**
 * Sends only what changed. An emptied optional field becomes an explicit `null`, which the
 * backend documents as "clear this field"; an untouched field is omitted so it stays put.
 */
export const buildProfilePayload = (form, profile) => {
  const payload = {};
  const displayName = form.displayName.trim();
  if (displayName !== profile.displayName) payload.displayName = displayName;

  for (const field of OPTIONAL_FIELDS) {
    const next = form[field].trim() === '' ? null : form[field].trim();
    if (next !== (profile[field] ?? null)) payload[field] = next;
  }

  return payload;
};
