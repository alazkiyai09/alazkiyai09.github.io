import experience from './experience.json';

export const bankRole = experience.find(role => role.id === 'itsec')!;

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
        detail: 'I traced missing transactions to a converter that merged separate records. I used Postman and SAS testing tools to compare what arrived at the bank’s interface with what the fraud rules engine received.',
        example: { href: '/projects/missing-transactions/', label: 'Follow the transaction investigation' },
      },
      {
        id: 'training',
        title: 'User training',
        highlight: 'I trained staff to monitor SAS Fraud Management and investigate incidents independently.',
        detail: 'I trained bank staff to monitor the platform and investigate incidents on their own. We reproduced problems together and used their feedback to decide when to change the application or agree on a workaround.',
      },
      {
        id: 'incidents',
        title: 'Incident response and documentation',
        detail: 'On a rotating support team, I investigated production incidents and documented root causes, preventive actions and support procedures. I reported daily activity and monthly findings to the bank and ITSEC Asia.',
      },
    ],
  },
  {
    title: 'Reporting and monitoring',
    items: [
      {
        id: 'reporting',
        title: 'Reporting automation',
        highlight: 'Other engineers adopted my Python and SQL tools for monthly reports and one-off requests.',
        detail: 'Other engineers used my scripts to prepare Excel files for monthly reports and one-off requests. I scheduled off-peak SQL extracts with Linux cron and wrote Python scripts to combine transaction data with application logs.',
        example: { href: '/about/#reporting', label: 'See how the team prepared reports' },
      },
      {
        id: 'monitoring',
        title: 'Monitoring feeds',
        detail: 'Operators saw updates more frequently after I prepared feeds from application logs and SQL queries for Kafka and Elasticsearch. The bank managed both systems.',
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
        detail: 'I helped bank users test changes before release. I checked APIs with Postman, ran system integration and stress tests, and supported user acceptance testing. I wrote rollout and rollback procedures and helped the team apply hotfixes.',
      },
      {
        id: 'database',
        title: 'IBM Db2 maintenance',
        detail: 'I adapted a SAS support procedure for monthly Db2 partitioning to fit the bank’s backup and housekeeping schedule. I validated the changes in development and test environments before rollout.',
      },
      {
        id: 'security',
        title: 'Platform security',
        detail: 'I assessed SAS Fraud Management and SAS Viya and helped the team resolve security findings on both platforms.',
      },
    ],
  },
];

export const highlights = responsibilityGroups.flatMap(group => group.items).filter(item => item.highlight);
