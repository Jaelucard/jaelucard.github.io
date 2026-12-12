import { referenceLap } from '../../features/lap/reference.ts';
import { encodeLap } from '../../features/lap/telemetry.ts';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(encodeLap(referenceLap()));
}
