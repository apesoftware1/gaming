import Link from 'next/link';
import { PaymentResultCard } from './PaymentResultCard';
import { PRIMARY_ACTION_CLASSNAME, SECONDARY_ACTION_CLASSNAME } from './paymentActionStyles';
import { PRESENTATION_BY_OUTCOME } from './paymentOutcomePresentation';

export const PaymentOutcomeCard = ({ outcome, reference }) => {
  const presentation = PRESENTATION_BY_OUTCOME[outcome] ?? PRESENTATION_BY_OUTCOME.confirming;

  return (
    <PaymentResultCard
      variant={presentation.variant}
      statusLabel={presentation.statusLabel}
      heading={presentation.heading}
      message={presentation.message}
      reference={reference}
    >
      <Link href="/" className={PRIMARY_ACTION_CLASSNAME}>
        Back to Home
      </Link>
      <Link href="/bookings" className={SECONDARY_ACTION_CLASSNAME}>
        My Bookings
      </Link>
      {presentation.showTournamentsLink && (
        <Link href="/tournaments" className={SECONDARY_ACTION_CLASSNAME}>
          Browse Tournaments
        </Link>
      )}
    </PaymentResultCard>
  );
};
