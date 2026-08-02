import { json } from '../_shared/cors.ts';

// Simple health / diagnostics endpoint for uptime checks.
Deno.serve(async () => {
  return json({
    service: 'musical-edge',
    status: 'ok',
    region: Deno.env.get('REGION') ?? 'unknown',
    time: new Date().toISOString(),
  });
});
