import type { APIRoute } from 'astro';
import procureflow from '../../data/checks/procureflow.json';
import releaseguard from '../../data/checks/releaseguard.json';
import purchasingRetest from '../../data/checks/procureflow-retest.json';
import dispatchRetest from '../../data/checks/releaseguard-retest.json';

export function getStaticPaths() {
  const records = {
    procureflow, releaseguard,
    'procureflow-retest': purchasingRetest, 'releaseguard-retest': dispatchRetest,
  };
  return Object.entries(records).map(([slug, record]) => ({
    params: { slug }, props: { record },
  }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.record, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
