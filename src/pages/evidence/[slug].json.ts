import type { APIRoute } from 'astro';
import procurement from '../../data/evidence/procureflow.json';
import release from '../../data/evidence/releaseguard.json';
import review from '../../data/evidence/fraudshield-rag.json';

// Only these three reviewed summaries are public. Keep the underlying run logs private.
export function getStaticPaths() {
  const records = { procureflow: procurement, releaseguard: release, 'fraudshield-rag': review };
  return Object.entries(records).map(([slug, record]) => ({ params: { slug }, props: { record } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.record, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
