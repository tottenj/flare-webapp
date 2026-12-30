import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import LinkButton from '@/components/buttons/linkButton/LinkButton';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';
import SaveEventButton from './save-event-button/SaveEventButton';

type EventActionsProps = {
  event: Pick<EventDetailsViewModel, 'id' | 'price' | 'ticketLink' | 'canSave' | 'isSaved'>;
  /**
   * For a sidebar: puts the price above full-width buttons on large screens. Smaller screens keep
   * the row, which is short enough to stick to the bottom of a phone.
   */
  stacked?: boolean;
};

export default function EventActions({ event, stacked = false }: EventActionsProps) {
  const { id, price, ticketLink, canSave, isSaved } = event;

  return (
    <div className="@container w-full">
      <div
        className={clsx(
          'flex flex-wrap items-center justify-between gap-3',
          stacked && 'lg:flex-col lg:items-stretch'
        )}
      >
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-heading text-2xl font-bold">{price.amount}</span>
          {price.currency && <span className="text-muted text-sm">{price.currency}</span>}
        </p>
        <div className={clsx('flex grow gap-3 @xl:grow-0', stacked && 'lg:flex-col')}>
          {ticketLink && (
            <LinkButton
              href={ticketLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get tickets (opens in new tab)"
              size="lg"
              className={clsx('grow', stacked && 'lg:w-full')}
            >
              Get tickets
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
            </LinkButton>
          )}
          {canSave && (
            <SaveEventButton
              eventId={id}
              isInitiallySaved={isSaved}
              className={stacked ? 'lg:w-full' : undefined}
            />
          )}
        </div>
      </div>
    </div>
  );
}
