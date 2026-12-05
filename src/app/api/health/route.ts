// Liveness probe for the Docker HEALTHCHECK and Coolify's zero-downtime swap.
// Deliberately dependency-free: a Resend outage should break the contact
// form, not drop the whole container out of the proxy.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok' }, { headers: { 'Cache-Control': 'no-store' } });
}
