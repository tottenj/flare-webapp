import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import LinkButton from '@/components/buttons/linkButton/LinkButton';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';
import SaveEventButton from './save-event-button/SaveEventButton';

type EventActionsProps = {
  event: Pick<EventDetailsViewModel, 'id' | 'price' | 'ticketLink' | 'canSave' | 'isSaved'>;
  /** Puts the price above full-width buttons, for a narrow column such as a sidebar. */
  stacked?: boolean;
};

export default function EventActions({ event, stacked = false }: EventActionsProps) {
  const { id, price, ticketLink, canSave, isSaved } = event;

  return (
    <div
      className={clsx(
        'flex w-full gap-3',
        stacked ? 'flex-col' : 'flex-wrap items-center justify-between'
      )}
    >
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-heading text-2xl font-bold">{price.amount}</span>
        {price.currency && <span className="text-muted text-sm">{price.currency}</span>}
      </p>
      <div className={clsx('flex gap-3', stacked ? 'flex-col' : 'grow sm:grow-0')}>
        {ticketLink && (
          <LinkButton
            href={ticketLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get tickets (opens in new tab)"
            size="lg"
            fullWidth={stacked}
            className={stacked ? undefined : 'grow'}
          >
            Get tickets
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
          </LinkButton>
        )}
        {canSave && <SaveEventButton eventId={id} isInitiallySaved={isSaved} fullWidth={stacked} />}
      </div>
    </div>
  );
}
