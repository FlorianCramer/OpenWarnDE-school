import { describe, expect, it } from 'vitest';
import { GET } from './route.js';

describe('GET /api/v1/health', () => {
  it('returns the API process status without claiming dependency readiness', async () => {
    const response = GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      success: true,
      data: { status: 'ok' },
    });
  });
});
