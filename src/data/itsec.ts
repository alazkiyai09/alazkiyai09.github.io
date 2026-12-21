import experience from './experience.json';

export const bankRole = experience.find(role => role.id === 'itsec')!;

type Responsibility = {
  id: string;
  title: string;
  detail: string;
  highlight?: string;
  example?: { href: string; label: string };
};

export const responsibilities: Responsibility[] = [
  {
    id: 'investigation',
    title: 'Transaction reconciliation',
    detail: 'I followed transactions from the bank’s interface through the converter and into the SAS rules engine. Postman and SAS testing tools helped me isolate a mapping error. Several transactions arrived separately but appeared downstream as a single record.',
    example: { href: '/projects/missing-transactions/', label: 'Follow the investigation' },
  },
  {
    id: 'releases',
    title: 'Production releases',
    highlight: 'I tested changes with bank users, wrote rollout and rollback procedures, and helped apply hotfixes.',
    detail: 'I checked APIs with Postman, ran system integration tests (SIT) and stress tests, and supported bank staff during user acceptance testing (UAT). I documented how to deploy each change and how to roll it back, and helped the team apply hotfixes.',
  },
  {
    id: 'reporting',
    title: 'Reporting automation',
    highlight: 'Other engineers adopted my Python and SQL tools for monthly reports and one-off requests.',
    detail: 'I scheduled off-peak SQL extracts with Linux cron. My Python scripts combined previously extracted transactions and application logs, filtered out unrelated records and prepared Excel files. I added error handling and logs so teammates could investigate failed runs. Other engineers used the tools for monthly reporting and ad hoc requests.',
    example: { href: '/about/#reporting', label: 'See how the report was prepared' },
  },
  {
    id: 'training',
    title: 'User training',
    highlight: 'I trained staff to monitor SAS Fraud Management and investigate incidents independently.',
    detail: 'I worked directly with bank staff to reproduce problems and turn their feedback into application changes or practical workarounds. I trained users to monitor the platform and investigate incidents on their own.',
  },
  {
    id: 'monitoring',
    title: 'Monitoring feeds',
    detail: 'I prepared application log and SQL feeds for the bank’s Kafka and Elasticsearch systems. The more frequent refresh helped operators see updates sooner. The bank managed the monitoring infrastructure.',
    example: { href: '/about/#monitoring', label: 'See what a faster refresh changes' },
  },
  {
    id: 'incidents',
    title: 'Incident response and documentation',
    detail: 'I investigated production incidents and documented root causes and preventive actions. Our team shortened its response time. I reported daily activity and monthly findings to the bank and ITSEC Asia, and wrote technical procedures for the support team.',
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
  {
    id: 'risk',
    title: 'Fraud rule analysis',
    detail: 'I analyzed transaction patterns to help the bank’s risk team evaluate proposed fraud rules. The risk team made the final decisions about which rules to use.',
  },
];

export const highlights = responsibilities.filter(item => item.highlight);
