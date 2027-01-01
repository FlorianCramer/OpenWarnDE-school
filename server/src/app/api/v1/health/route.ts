import type { ApiSuccess, HealthData } from '@openwarnde/shared';

export function GET(): Response {
  const body: ApiSuccess<HealthData> = {
    success: true,
    data: { status: 'ok' },
  };

  return Response.json(body);
}
