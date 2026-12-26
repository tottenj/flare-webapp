import type { GetUserContext } from '@/lib/schemas/userContext/GetUserContextSchema';

/** A signed-in person looking at an event, with every organization they belong to. */
export type EventViewer = {
  userId: string;
  orgIds: string[];
};

export function toEventViewer(ctx: GetUserContext): EventViewer {
  return {
    userId: ctx.actor.userId,
    orgIds: ctx.organizationMemberships.map(({ organization }) => organization.id),
  };
}
