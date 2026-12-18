'use client';

import { ConfirmAction } from './ConfirmAction';
import { useStaffMutation } from '../../lib/staff/useStaffMutation';
import { ACTION_BUTTON_CLASSNAME } from './staffStyles';

/**
 * One documented status transition, guarded by a confirmation step and driven by the caller's
 * own request. A refused transition leaves the confirmation open with the backend's message, so
 * the operator never sees a record advance unless the backend accepted the change. `onDone`
 * fires only after a successful write, so the caller can re-read its data from the backend.
 */
export const StatusAction = ({
  label,
  description,
  confirmLabel,
  requireReason = false,
  onRun,
  onDone,
  triggerClassName = ACTION_BUTTON_CLASSNAME,
}) => {
  const { isPending, error, run, clearError } = useStaffMutation();

  return (
    <ConfirmAction
      label={label}
      description={description}
      confirmLabel={confirmLabel ?? label}
      requireReason={requireReason}
      reasonPlaceholder="Reason for this change"
      isBusy={isPending}
      error={error}
      onOpen={clearError}
      triggerClassName={triggerClassName}
      onConfirm={async (reason) => {
        const result = await run(() => onRun(reason));
        if (!result.ok) return false;
        onDone?.();
        return true;
      }}
    />
  );
};
