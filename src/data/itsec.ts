import experience from './experience.json';

export const bankRole = experience.find(role => role.id === 'itsec')!;

export const releaseCount = '15+ production releases';
export const reporting = 'Teammates adopted my Python and SQL tools for monthly reports and one-off requests.';
export const processingTime = 'Consolidating one month of previously extracted transactions and logs for Excel took about 30 minutes, excluding analysis.';
export const monitoring = 'I prepared SQL and log feeds for Kafka and Elasticsearch, both managed by the bank.';
export const refreshInterval = 'I helped shorten the monitoring refresh interval from 30 minutes to 1–5 minutes.';
export const incidentResponse = 'I helped the team reduce incident response time from 20 minutes to under 5 minutes.';

type Responsibility = {
  id: string;
  title: string;
  detail: string;
  highlight?: string;
  example?: { href: string; label: string };
};

export const responsibilityGroups: { title: string; items: Responsibility[] }[] = [
  {
    title: 'Investigations and user support',
    items: [
      {
        id: 'investigation',
        title: 'Transaction reconciliation',
        detail: 'I traced missing transactions to a converter mapping defect that merged distinct transactions. I used Postman and SAS testing tools to compare what arrived at the bank’s interface with what the fraud rules engine received.',
        example: { href: '/projects/missing-transactions/', label: 'Follow the transaction investigation' },
      },
      {
        id: 'training',
        title: 'User training',
        highlight: 'I trained staff to monitor SAS Fraud Management and investigate incidents independently.',
        detail: 'I trained bank staff to monitor SAS Fraud Management and investigate incidents on their own. We reproduced problems together and used their feedback to decide when a workaround would suffice and when to change the application.',
      },
      {
        id: 'incidents',
        title: 'Incident response and documentation',
        detail: `${incidentResponse} I documented root causes and preventive actions. In total, I wrote 40+ reports, procedures and technical documents.`,
      },
    ],
  },
  {
    title: 'Reporting and monitoring',
    items: [
      {
        id: 'reporting',
        title: 'Reporting automation',
        highlight: reporting,
        detail: `${reporting} ${processingTime}`,
        example: { href: '/about/#reporting', label: 'See how the team prepared reports' },
      },
      {
        id: 'monitoring',
        title: 'Monitoring feeds',
        detail: `${monitoring} ${refreshInterval}`,
        example: { href: '/about/#monitoring', label: 'See how monitoring updates changed' },
      },
      {
        id: 'risk',
        title: 'Fraud rule analysis',
        detail: 'I analyzed transaction patterns to help the bank’s risk team evaluate proposed fraud rules. The risk team decided which rules to use.',
      },
    ],
  },
  {
    title: 'Releases and platform maintenance',
    items: [
      {
        id: 'releases',
        title: 'Production releases',
        highlight: 'I tested changes with bank users, wrote rollout and rollback procedures, and helped apply hotfixes.',
        detail: `I supported ${releaseCount} through API checks with Postman, integration testing, user acceptance testing and stress testing. I wrote rollout and rollback procedures and helped apply hotfixes.`,
      },
      {
        id: 'database',
        title: 'IBM Db2 maintenance',
        detail: 'I adapted a SAS support procedure for monthly Db2 partitioning to fit the bank’s backup and housekeeping schedule. I validated the changes in development and test environments before rollout.',
      },
      {
        id: 'security',
        title: 'Platform security',
        detail: 'I helped resolve 25+ security findings across SAS Fraud Management and SAS Viya.',
      },
    ],
  },
];

export const highlights = responsibilityGroups.flatMap(group => group.items).filter(item => item.highlight);
