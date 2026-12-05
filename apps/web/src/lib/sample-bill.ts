/**
 * An invented AWS account, used on the home page to show what a review looks like.
 * It describes no real customer. Every place that shows these figures labels them "sample".
 */
export type Evidence = "Billing export" | "Read-only access";

export type SampleLine = {
  id: string;
  service: string;
  detail: string;
  usage: string;
  /** Monthly charge before the review, whole USD. */
  before: number;
  /** Monthly charge after the change; equal to `before` when the line was left alone. */
  after: number;
  note: string;
  evidence: Evidence;
};

export const sampleBill = {
  provider: "Amazon Web Services",
  period: "1–30 November 2026",
  lines: [
    {
      id: "ec2-prod",
      service: "Amazon EC2",
      detail: "Production, on-demand",
      usage: "41,600 instance-hours",
      before: 18_420,
      after: 16_600,
      note: "The base load runs around the clock at the on-demand rate. A one-year Compute Savings Plan, no upfront, now covers that part only.",
      evidence: "Billing export",
    },
    {
      id: "ec2-nonprod",
      service: "Amazon EC2",
      detail: "Staging and development",
      usage: "24 h × 7 days",
      before: 4_310,
      after: 3_060,
      note: "Two of the five environments sit unused at night and at weekends. They now stop on a schedule the team can override.",
      evidence: "Read-only access",
    },
    {
      id: "s3-standard",
      service: "Amazon S3",
      detail: "Standard storage",
      usage: "212 TB-months",
      before: 4_880,
      after: 4_410,
      note: "Old access logs that nobody reads. A lifecycle rule moves them to an archive class.",
      evidence: "Read-only access",
    },
    {
      id: "rds-instances",
      service: "Amazon RDS",
      detail: "PostgreSQL instances",
      usage: "2 × db.r6g.2xlarge",
      before: 3_960,
      after: 3_960,
      note: "Sized for its load, with room for peaks. Left alone.",
      evidence: "Read-only access",
    },
    {
      id: "nat",
      service: "NAT Gateway",
      detail: "Data processed",
      usage: "68 TB",
      before: 3_120,
      after: 1_390,
      note: "Half of it was traffic to S3 in the same Region. That part now goes through a gateway endpoint, which has no processing charge.",
      evidence: "Billing export",
    },
    {
      id: "ebs-gp2",
      service: "Amazon EBS",
      detail: "gp2 volumes",
      usage: "28.6 TB-months",
      before: 2_860,
      after: 2_290,
      note: "The same volumes, changed to gp3 in place, without downtime.",
      evidence: "Billing export",
    },
    {
      id: "transfer-out",
      service: "Data transfer",
      detail: "Out to the internet",
      usage: "21 TB",
      before: 2_140,
      after: 2_140,
      note: "Traffic to customers. Checked; nothing to change.",
      evidence: "Billing export",
    },
    {
      id: "cloudfront",
      service: "Amazon CloudFront",
      detail: "Requests and transfer",
      usage: "1.9 billion requests",
      before: 2_380,
      after: 2_380,
      note: "Cache hit rate is already high. Nothing to change.",
      evidence: "Billing export",
    },
    {
      id: "elasticache",
      service: "Amazon ElastiCache",
      detail: "Redis OSS nodes",
      usage: "3 × cache.r7g.large",
      before: 1_420,
      after: 1_420,
      note: "Memory is three-quarters used at peak. Left alone.",
      evidence: "Read-only access",
    },
    {
      id: "logs",
      service: "CloudWatch Logs",
      detail: "Ingestion and storage",
      usage: "2.9 TB in, 3.4 TB kept",
      before: 1_780,
      after: 1_040,
      note: "Debug logs from every service, kept forever. Debug is off in production and retention is 30 days.",
      evidence: "Read-only access",
    },
    {
      id: "lambda",
      service: "AWS Lambda",
      detail: "Requests and duration",
      usage: "310 million requests",
      before: 890,
      after: 890,
      note: "Already on Arm, with memory set from measured use. Left alone.",
      evidence: "Read-only access",
    },
    {
      id: "rds-extended",
      service: "Amazon RDS",
      detail: "Extended Support",
      usage: "PostgreSQL 12, 16 vCPU",
      before: 1_150,
      after: 0,
      note: "A database past its standard support date carries a surcharge. Upgraded to a supported version.",
      evidence: "Billing export",
    },
    {
      id: "ebs-unattached",
      service: "Amazon EBS",
      detail: "Unattached volumes",
      usage: "37 volumes",
      before: 940,
      after: 40,
      note: "Attached to nothing since March. Snapshotted first, then deleted.",
      evidence: "Read-only access",
    },
  ] satisfies SampleLine[],
};

export const sampleTotals = {
  before: sampleBill.lines.reduce((sum, line) => sum + line.before, 0),
  after: sampleBill.lines.reduce((sum, line) => sum + line.after, 0),
};
