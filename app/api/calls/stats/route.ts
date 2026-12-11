import { forwardToBackend } from '@/lib/backend';
import { requireCallRole } from '@/lib/callsServer';

// Calls placed this month (total / answered / missed), for the overview card.
export async function GET() {
  const denied = await requireCallRole();
  if (denied) return denied;
  const { status, data } = await forwardToBackend('/calls/stats', { cache: 'no-store' });
  return Response.json(data ?? {}, { status });
}
