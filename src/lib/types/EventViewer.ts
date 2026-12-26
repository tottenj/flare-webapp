/** A signed-in person looking at an event, with every organization they belong to. */
export type EventViewer = {
  userId: string;
  orgIds: string[];
};
