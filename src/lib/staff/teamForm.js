/**
 * Form state for the documented team DTOs. Create names a captain account
 * (`CreateTeamForCustomerDto`); edit changes only the name and description (`UpdateTeamDto`) —
 * captaincy moves by transfer and status is not settable. There is no capacity field.
 */
export const teamFormFrom = (team = {}) => ({
  captainUserId: team.captainUserId ?? '',
  name: team.name ?? '',
  description: team.description ?? '',
});

export const buildCreateTeamPayload = (form) => {
  const payload = { captainUserId: form.captainUserId.trim(), name: form.name.trim() };
  if (form.description.trim()) payload.description = form.description.trim();
  return payload;
};

export const buildUpdateTeamPayload = (form) => ({
  name: form.name.trim(),
  description: form.description.trim() ? form.description.trim() : null,
});

export const validateTeamForm = (form, { requireCaptain }) => {
  const errors = {};
  if (requireCaptain && !form.captainUserId.trim()) {
    errors.captainUserId = 'A captain account id is required.';
  }
  if (!form.name.trim()) errors.name = 'A team name is required.';
  return errors;
};

export const hasFormErrors = (errors) => Object.keys(errors).length > 0;
