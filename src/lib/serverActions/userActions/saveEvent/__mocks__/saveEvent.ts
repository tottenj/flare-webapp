import type { ActionResult } from '@/lib/types/responses/ActionResult';

// Storybook uses this because the real action needs the server.
export default async function saveEvent(): Promise<ActionResult<void>> {
  return { ok: true, data: undefined };
}
