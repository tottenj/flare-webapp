import LinkButton from '@/components/buttons/linkButton/LinkButton';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function EventsPage() {
  return (
    <div className="flex w-full justify-end">
      <LinkButton className="self-end" href="events/new">
        <div className="flex items-center justify-center gap-2">
          Create New Event <FontAwesomeIcon icon={faPlus} aria-hidden="true" />
        </div>
      </LinkButton>
    </div>
  );
}
