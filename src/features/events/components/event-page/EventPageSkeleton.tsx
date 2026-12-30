/** Stands in for the event page's dark header while the event loads. */
export default function EventPageSkeleton() {
  return (
    <div role="status" className="bg-flare-event-header h-72">
      <span className="sr-only">Loading event</span>
    </div>
  );
}
